import { mkdirSync, rmSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { dirname, resolve } from 'node:path'

const releaseFile=resolve('release/nanjing-red-atlas-v1.0.0.zip')
const packageRunner=process.env.npm_execpath
if(!packageRunner)throw new Error('未找到包管理器执行路径')
const build=spawnSync(process.execPath,[packageRunner,'run','build'],{stdio:'inherit'})
if(build.status!==0)process.exit(build.status??1)
mkdirSync(dirname(releaseFile),{recursive:true})
rmSync(releaseFile,{force:true})
const archive=process.platform==='win32'
  ? spawnSync('powershell',['-NoProfile','-Command',`Compress-Archive -Path 'dist\\*' -DestinationPath '${releaseFile}' -CompressionLevel Optimal`],{stdio:'inherit'})
  : spawnSync('zip',['-r',releaseFile,'.'],{cwd:resolve('dist'),stdio:'inherit'})
if(archive.status!==0)process.exit(archive.status??1)
console.log(`离线发布包已生成：${releaseFile}`)
