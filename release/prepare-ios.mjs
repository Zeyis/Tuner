import {copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync, readdirSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import plist from 'plist'
import assert from 'node:assert/strict'

const build = process.env.BUILD_NUMBER || '1'
assert.match(build, /^[1-9]\d*$/)
assert(!existsSync('ios'), 'Use a clean checkout to protect the native project')
mkdirSync('www')
const pages = ['index.html','policies.html']
for (const page of pages) copyFileSync(page,'www/'+page)
execFileSync(process.execPath,['node_modules/@capacitor/cli/bin/capacitor','add','ios'],{stdio:'inherit'})

const app = 'ios/App/App'
const path = app+'/Info.plist'
const info = plist.parse(readFileSync(path,'utf8'))
info.NSMicrophoneUsageDescription = 'Fretwave listens to your guitar or voice to show your pitch. Audio stays on your device.'
info.NSPhotoLibraryUsageDescription = 'Choose a cover for your practice library.'
info.UIUserInterfaceStyle = 'Dark'
writeFileSync(path,plist.build(info))
const project = app+'.xcodeproj/project.pbxproj'
let settings = readFileSync(project,'utf8')
for (const [key,value] of Object.entries({CURRENT_PROJECT_VERSION:build,TARGETED_DEVICE_FAMILY:'1',MARKETING_VERSION:'1.0.0'})) {
  const pattern = new RegExp(key+' = [^;]+;', 'g')
  assert.equal(settings.match(pattern)?.length,2,key)
  settings = settings.replace(pattern,key+' = '+value+';')
}
writeFileSync(project,settings)
for (const [set,size,count] of [['AppIcon.appiconset',1024,1],['Splash.imageset',2732,3]]) {
  const dir = app+'/Assets.xcassets/'+set+'/'
  const files = readdirSync(dir).filter(f=>f.endsWith('.png'))
  assert.equal(files.length,count)
  for (const file of files) copyFileSync('release/wave-'+size+'.png',dir+file)
}
for (const page of pages) assert.deepEqual(readFileSync(app+'/public/'+page),readFileSync(page))
