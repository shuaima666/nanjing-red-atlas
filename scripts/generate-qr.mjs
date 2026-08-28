import QRCode from 'qrcode'
const url = process.argv[2]
if (!url || !/^https:\/\//.test(url)) { console.error('用法：npm run qr -- https://正式公网地址'); process.exit(1) }
await QRCode.toFile('public/qr/nanjing-red-atlas.png', url, { width: 960, margin: 2, color: { dark: '#64171b', light: '#fffaf1' } })
console.log('二维码已生成：public/qr/nanjing-red-atlas.png')
