// RiderKaki in Chinese (简体中文), Malay (Bahasa Melayu) and Tamil (தமிழ்).
// Loaded only when a rider picks one of these languages. The app itself is written in English;
// this file swaps the words on screen (and the spoken directions) as they appear.
// Place and street names, and tips written by riders, stay as they are.

export const LANG_NAMES = { en: 'English', zh: '中文', ms: 'Melayu', ta: 'தமிழ்' };
const IDX = { zh: 0, ms: 1, ta: 2 };

// English on screen → [Chinese, Malay, Tamil]
const DICT = {
  // ---- search bar, chips, map ----
  'Search': ['搜索', 'Cari', 'தேடு'],
  'Search places': ['搜索地点', 'Cari tempat', 'இடங்களைத் தேடு'],
  'Clear search': ['清除搜索', 'Kosongkan carian', 'தேடலை அழி'],
  'Show my location': ['显示我的位置', 'Tunjuk lokasi saya', 'என் இருப்பிடத்தைக் காட்டு'],
  'Map layers': ['地图图层', 'Lapisan peta', 'வரைபட அடுக்குகள்'],
  'Map layers and alerts': ['地图图层和提醒', 'Lapisan peta dan amaran', 'வரைபட அடுக்குகள் மற்றும் எச்சரிக்கைகள்'],
  'Map layers, alerts and settings': ['地图图层、提醒和设置', 'Lapisan peta, amaran dan tetapan', 'அடுக்குகள், எச்சரிக்கைகள், அமைப்புகள்'],
  'Install': ['安装', 'Pasang', 'நிறுவு'],
  'Recent': ['最近', 'Terkini', 'சமீபத்தியவை'],
  'Saved': ['已保存', 'Disimpan', 'சேமிக்கப்பட்டது'],
  'Searching…': ['搜索中…', 'Mencari…', 'தேடுகிறது…'],
  'Loading…': ['加载中…', 'Memuatkan…', 'ஏற்றுகிறது…'],
  'No places found': ['找不到地点', 'Tiada tempat dijumpai', 'இடங்கள் எதுவும் இல்லை'],
  'Zoom in': ['放大', 'Zum masuk', 'பெரிதாக்கு'],
  'Zoom out': ['缩小', 'Zum keluar', 'சிறிதாக்கு'],
  'Drag to rotate map, click to reset north': ['拖动旋转地图，点击回到北方', 'Seret untuk putar peta, ketik untuk arah utara', 'சுழற்ற இழுக்கவும், வடக்கிற்குத் தட்டவும்'],
  'Reset bearing to north': ['回到北方', 'Kembali ke arah utara', 'வடக்கு நோக்கி மீட்டமை'],
  'Toggle attribution': ['地图来源', 'Sumber peta', 'வரைபட மூலங்கள்'],

  // ---- layers ----
  'Rain': ['下雨', 'Hujan', 'மழை'],
  'Traffic': ['交通', 'Trafik', 'போக்குவரத்து'],
  'Live traffic': ['实时交通', 'Trafik langsung', 'நேரடிப் போக்குவரத்து'],
  'Traffic incidents': ['交通事故', 'Insiden trafik', 'போக்குவரத்து விபத்துகள்'],
  'Traffic cameras': ['交通摄像头', 'Kamera trafik', 'போக்குவரத்துக் கேமராக்கள்'],
  'Motorcycle parking': ['摩托车停车', 'Parkir motosikal', 'மோட்டார் சைக்கிள் நிறுத்தம்'],
  'Car parking': ['汽车停车', 'Parkir kereta', 'கார் நிறுத்தம்'],
  'Parking': ['停车', 'Parkir', 'வாகன நிறுத்தம்'],
  'Bicycle parking': ['自行车停车', 'Parkir basikal', 'சைக்கிள் நிறுத்தம்'],
  'Bike parking': ['自行车停车', 'Parkir basikal', 'சைக்கிள் நிறுத்தம்'],
  'Bike shops and repair': ['自行车店和维修', 'Kedai dan baiki basikal', 'சைக்கிள் கடைகள், பழுதுபார்ப்பு'],
  'Cycling paths': ['自行车道', 'Laluan basikal', 'சைக்கிள் பாதைகள்'],
  'Path problems': ['道路问题', 'Masalah laluan', 'பாதை பிரச்சினைகள்'],
  'Bus stops': ['巴士站', 'Perhentian bas', 'பேருந்து நிறுத்தங்கள்'],
  'Toilets': ['厕所', 'Tandas', 'கழிப்பறைகள்'],
  'Drinking water': ['饮用水', 'Air minuman', 'குடிநீர்'],
  'Water': ['饮用水', 'Air', 'குடிநீர்'],
  'Shelters': ['避雨处', 'Tempat berteduh', 'மழை ஒதுங்குமிடங்கள்'],
  'Floods': ['水灾', 'Banjir', 'வெள்ளம்'],
  'Rain forecast for the next 2 hours, and where it is raining now': ['未来2小时降雨预报，以及正在下雨的地方', 'Ramalan hujan 2 jam akan datang, dan tempat hujan sekarang', 'அடுத்த 2 மணி நேர மழை முன்னறிவிப்பு, இப்போது மழை பெய்யும் இடங்கள்'],
  'Accidents, breakdowns and road works (LTA)': ['事故、抛锚和道路工程（陆交局）', 'Kemalangan, kerosakan dan kerja jalan (LTA)', 'விபத்துகள், பழுதுகள், சாலைப் பணிகள் (LTA)'],
  'Expressways and main roads: green moving, orange slow, red jammed. Every 5 min (LTA)': ['高速公路和主干道：绿色顺畅，橙色缓慢，红色堵塞。每5分钟更新（陆交局）', 'Lebuh raya dan jalan utama: hijau lancar, oren perlahan, merah sesak. Setiap 5 min (LTA)', 'விரைவுச் சாலைகள்: பச்சை சீராக, ஆரஞ்சு மெதுவாக, சிவப்பு நெரிசல். 5 நிமிடத்திற்கு ஒருமுறை (LTA)'],
  'Live photos of the Causeway, Second Link and Sentosa Gateway (LTA)': ['新柔长堤、第二通道和圣淘沙通道的实时照片（陆交局）', 'Foto langsung Tambak, Laluan Kedua dan Sentosa Gateway (LTA)', 'காஸ்வே, இரண்டாவது இணைப்பு, சென்டோசா நேரடிப் படங்கள் (LTA)'],
  'Green numbers: free lots right now. Grey M: other motorcycle parking (no live count)': ['绿色数字：现在的空位。灰色M：其他摩托车停车处（无实时数据）', 'Nombor hijau: petak kosong sekarang. M kelabu: parkir motosikal lain (tiada kiraan langsung)', 'பச்சை எண்கள்: இப்போது காலி இடங்கள். சாம்பல் M: மற்ற இடங்கள் (நேரடி எண்ணிக்கை இல்லை)'],
  'Purple numbers: free lots right now. Grey P: other car parks, incl. private (no live count)': ['紫色数字：现在的空位。灰色P：其他停车场，包括私人（无实时数据）', 'Nombor ungu: petak kosong sekarang. P kelabu: tempat letak kereta lain (tiada kiraan langsung)', 'ஊதா எண்கள்: இப்போது காலி இடங்கள். சாம்பல் P: மற்ற நிறுத்துமிடங்கள் (நேரடி எண்ணிக்கை இல்லை)'],
  'Bus stop and other shelters, to wait out the rain': ['巴士站和其他避雨处', 'Perhentian bas dan tempat berteduh lain, untuk tunggu hujan reda', 'மழை நிற்கும் வரை காத்திருக்க பேருந்து நிறுத்தங்கள், கூரைகள்'],
  'Every bus stop with its 5-digit code and live bus times (LTA). Shown by itself when you zoom in; switch on to see them from further out': ['每个巴士站及其5位数代码和实时巴士时间（陆交局）。放大时自动显示；打开可从远处查看', 'Setiap perhentian bas dengan kod 5 digit dan masa bas langsung (LTA). Muncul sendiri bila zum masuk', 'ஒவ்வொரு பேருந்து நிறுத்தமும் 5 இலக்க எண், நேரடி நேரங்களுடன் (LTA). பெரிதாக்கும்போது தானாகக் காட்டும்'],
  'Flash floods reported by PUB right now': ['公用事业局现在报告的突发水灾', 'Banjir kilat dilaporkan PUB sekarang', 'PUB இப்போது அறிவித்த திடீர் வெள்ளம்'],
  'LTA bicycle racks where you are looking: sheltered or open, and how many lots': ['陆交局自行车架：有没有遮盖，以及车位数量', 'Rak basikal LTA: berbumbung atau terbuka, dan berapa petak', 'LTA சைக்கிள் நிறுத்தங்கள்: கூரை உள்ளதா, எத்தனை இடங்கள்'],
  'LTA cycling paths (pink) and park connectors (green). Green dots: park paths open to bikes. Grey dots: walkers only, push your bike': ['陆交局自行车道（粉色）和公园连道（绿色）。绿点：允许自行车的公园小径。灰点：只限步行，请推车', 'Laluan basikal LTA (merah jambu) dan penghubung taman (hijau). Titik kelabu: pejalan kaki sahaja, tolak basikal', 'LTA சைக்கிள் பாதைகள் (இளஞ்சிவப்பு), பூங்கா இணைப்புகள் (பச்சை). சாம்பல் புள்ளிகள்: நடைபாதை மட்டும், தள்ளிச் செல்லவும்'],
  'Blocked paths, works, tree roots and floods reported by riders. Gone after 7 days unless someone sees them again': ['骑士报告的道路堵塞、施工、树根和水浸。7天后消失，除非再有人看到', 'Laluan tersekat, kerja, akar pokok dan banjir dilaporkan penunggang. Hilang selepas 7 hari', 'ஓட்டுநர்கள் அறிவித்த தடைகள், பணிகள், வேர்கள், வெள்ளம். 7 நாட்களில் மறையும்'],
  'Bicycle shops, and free repair stations with a pump and tools (OpenStreetMap). For water, turn on Drinking water': ['自行车店，以及有打气筒和工具的免费维修站。需要水，请打开“饮用水”', 'Kedai basikal, dan stesen baiki percuma dengan pam dan alat. Untuk air, hidupkan Air minuman', 'சைக்கிள் கடைகள், இலவச பழுதுபார்க்கும் நிலையங்கள். தண்ணீருக்கு "குடிநீர்" இயக்கவும்'],
  'Zoom in to see them': ['放大查看', 'Zum masuk untuk lihat', 'பார்க்கப் பெரிதாக்கவும்'],
  'Zoom in to see bicycle parking': ['放大查看自行车停车处', 'Zum masuk untuk lihat parkir basikal', 'சைக்கிள் நிறுத்தங்களைப் பார்க்கப் பெரிதாக்கவும்'],

  // ---- alerts and settings sheet ----
  'Alerts': ['提醒', 'Amaran', 'எச்சரிக்கைகள்'],
  'Rain alerts': ['下雨提醒', 'Amaran hujan', 'மழை எச்சரிக்கை'],
  'Heat alerts': ['高温提醒', 'Amaran panas', 'வெப்ப எச்சரிக்கை'],
  'Flood alerts': ['水灾提醒', 'Amaran banjir', 'வெள்ள எச்சரிக்கை'],
  'When rain is forecast near you in the next 2 hours': ['未来2小时附近预报下雨时', 'Bila hujan diramal berhampiran dalam 2 jam', 'அடுத்த 2 மணி நேரத்தில் அருகில் மழை வரும்போது'],
  'A reminder to drink water when heat stress is high': ['高温时提醒你喝水', 'Peringatan minum air bila tekanan haba tinggi', 'வெப்பம் அதிகமாக இருக்கும்போது தண்ணீர் குடிக்க நினைவூட்டல்'],
  'When PUB reports a flash flood within 3 km of you': ['公用事业局报告你3公里内有突发水灾时', 'Bila PUB melaporkan banjir kilat dalam 3 km', 'உங்களிடமிருந்து 3 கி.மீ.க்குள் திடீர் வெள்ளம் இருந்தால்'],
  'Riding': ['骑行', 'Menunggang', 'பயணம்'],
  'Map turns with me': ['地图跟着我转', 'Peta berpusing dengan saya', 'வரைபடம் என்னுடன் திரும்பும்'],
  'Your direction always points up while riding': ['骑行时你的方向总是朝上', 'Arah anda sentiasa ke atas semasa menunggang', 'பயணத்தின்போது உங்கள் திசை எப்போதும் மேலே'],
  'Auto zoom': ['自动缩放', 'Zum automatik', 'தானியங்கி பெரிதாக்கல்'],
  'Zooms out when you go fast, in near turns and the end': ['快速时缩小，接近转弯和终点时放大', 'Zum keluar bila laju, zum masuk dekat simpang dan destinasi', 'வேகமாகச் செல்லும்போது சிறிதாக்கும், திருப்பங்களில் பெரிதாக்கும்'],
  'Battery saver': ['省电模式', 'Jimat bateri', 'பேட்டரி சேமிப்பு'],
  'Dark map, fewer updates between turns, no animations': ['深色地图，转弯之间较少更新，无动画', 'Peta gelap, kurang kemas kini, tiada animasi', 'இருண்ட வரைபடம், குறைவான புதுப்பிப்புகள், அசைவூட்டம் இல்லை'],
  'Display': ['显示', 'Paparan', 'காட்சி'],
  'Auto': ['自动', 'Auto', 'தானியங்கி'],
  'Light': ['浅色', 'Cerah', 'வெளிர்'],
  'Dark': ['深色', 'Gelap', 'இருண்ட'],
  'Auto follows your phone’s light or dark setting.': ['“自动”跟随手机的浅色或深色设置。', 'Auto ikut tetapan cerah atau gelap telefon anda.', 'தானியங்கி உங்கள் தொலைபேசி அமைப்பைப் பின்பற்றும்.'],
  'Battery saver is on, so the map stays dark.': ['省电模式已开启，地图保持深色。', 'Jimat bateri dihidupkan, jadi peta kekal gelap.', 'பேட்டரி சேமிப்பு இயக்கத்தில், வரைபடம் இருண்டதாக இருக்கும்.'],
  'More': ['更多', 'Lagi', 'மேலும்'],
  'Language': ['语言', 'Bahasa', 'மொழி'],
  'Done': ['完成', 'Selesai', 'முடிந்தது'],
  'Close': ['关闭', 'Tutup', 'மூடு'],
  'Cancel': ['取消', 'Batal', 'ரத்து'],
  'Back': ['返回', 'Kembali', 'பின்செல்'],
  'Send': ['发送', 'Hantar', 'அனுப்பு'],
  'Sending…': ['发送中…', 'Menghantar…', 'அனுப்புகிறது…'],
  'Report': ['报告', 'Lapor', 'புகாரளி'],
  'Add place': ['添加地点', 'Tambah tempat', 'இடத்தைச் சேர்'],
  'Add a missing place': ['添加缺少的地点', 'Tambah tempat yang tiada', 'விடுபட்ட இடத்தைச் சேர்'],
  '＋ Add a missing place': ['＋ 添加缺少的地点', '＋ Tambah tempat yang tiada', '＋ விடுபட்ட இடத்தைச் சேர்'],
  'Can’t find it? Put it on the map for other riders': ['找不到？帮其他骑士加到地图上', 'Tak jumpa? Letak di peta untuk penunggang lain', 'கிடைக்கவில்லையா? மற்றவர்களுக்காக வரைபடத்தில் சேர்க்கவும்'],
  'Send feedback': ['发送意见', 'Hantar maklum balas', 'கருத்து அனுப்பு'],
  'About and privacy': ['关于和隐私', 'Perihal dan privasi', 'பற்றி மற்றும் தனியுரிமை'],
  '🤝 Invite a kaki': ['🤝 邀请朋友', '🤝 Ajak kawan', '🤝 நண்பரை அழை'],
  '⚠️ Report a path problem': ['⚠️ 报告道路问题', '⚠️ Lapor masalah laluan', '⚠️ பாதை பிரச்சினையைப் புகாரளி'],
  '🌳 Park connector loops': ['🌳 公园连道环线', '🌳 Laluan gelung penghubung taman', '🌳 பூங்கா இணைப்புச் சுற்றுகள்'],
  '🚲 Cycling rules': ['🚲 骑车规则', '🚲 Peraturan berbasikal', '🚲 சைக்கிள் விதிகள்'],
  'Cycling rules': ['骑车规则', 'Peraturan berbasikal', 'சைக்கிள் விதிகள்'],
  'Cycling rules (LTA)': ['骑车规则（陆交局）', 'Peraturan berbasikal (LTA)', 'சைக்கிள் விதிகள் (LTA)'],
  'Park connector loops': ['公园连道环线', 'Laluan gelung penghubung taman', 'பூங்கா இணைப்புச் சுற்றுகள்'],

  // ---- place card ----
  'Go here': ['去这里', 'Pergi ke sini', 'இங்கே செல்'],
  'Start from here instead': ['改从这里出发', 'Mula dari sini', 'இங்கிருந்து தொடங்கு'],
  '＋ Add a pickup tip': ['＋ 添加取货提示', '＋ Tambah tip ambil barang', '＋ பிக்கப் குறிப்பு சேர்'],
  'Add a pickup tip': ['添加取货提示', 'Tambah tip ambil barang', 'பிக்கப் குறிப்பு சேர்'],
  'Closed for good?': ['已永久关闭？', 'Sudah tutup terus?', 'நிரந்தரமாக மூடப்பட்டதா?'],
  'Tap again to confirm it has closed for good': ['再点一次确认已永久关闭', 'Ketik lagi untuk sahkan sudah tutup terus', 'நிரந்தரமாக மூடியதை உறுதிப்படுத்த மீண்டும் தட்டவும்'],
  'Save this place': ['保存这个地点', 'Simpan tempat ini', 'இந்த இடத்தைச் சேமி'],
  'Remove from saved places': ['从已保存中移除', 'Buang dari tempat disimpan', 'சேமித்தவற்றிலிருந்து நீக்கு'],
  'Removed from saved': ['已从已保存中移除', 'Dibuang dari simpanan', 'சேமித்தவற்றிலிருந்து நீக்கப்பட்டது'],
  'Share this place': ['分享这个地点', 'Kongsi tempat ini', 'இந்த இடத்தைப் பகிர்'],
  'Share this route': ['分享这条路线', 'Kongsi laluan ini', 'இந்த வழியைப் பகிர்'],
  'Link copied': ['链接已复制', 'Pautan disalin', 'இணைப்பு நகலெடுக்கப்பட்டது'],
  'Shared with you on RiderKaki': ['通过RiderKaki分享给你', 'Dikongsi dengan anda di RiderKaki', 'RiderKaki-ல் உங்களுடன் பகிரப்பட்டது'],
  'Shared spot': ['分享的地点', 'Lokasi dikongsi', 'பகிரப்பட்ட இடம்'],
  'Rider tips': ['骑士提示', 'Tip penunggang', 'ஓட்டுநர் குறிப்புகள்'],
  'Your tip': ['你的提示', 'Tip anda', 'உங்கள் குறிப்பு'],
  'Share tip': ['分享提示', 'Kongsi tip', 'குறிப்பைப் பகிர்'],
  'Helpful details, e.g. #05-03, take lift B': ['有用的细节，例如 #05-03，搭B电梯', 'Butiran berguna, cth. #05-03, naik lif B', 'பயனுள்ள விவரம், எ.கா. #05-03, லிஃப்ட் B'],
  'Thanks! Your tip is on this place for other riders.': ['谢谢！你的提示已加到这个地点，其他骑士都能看到。', 'Terima kasih! Tip anda kini ada untuk penunggang lain.', 'நன்றி! உங்கள் குறிப்பு மற்றவர்களுக்குத் தெரியும்.'],
  'Wrong or rude? Flag this tip': ['错误或不礼貌？举报这条提示', 'Salah atau kasar? Lapor tip ini', 'தவறா அல்லது முரட்டுத்தனமா? புகாரளி'],
  'Thanks. Tips flagged by riders are hidden.': ['谢谢。被举报的提示会被隐藏。', 'Terima kasih. Tip yang dilapor akan disembunyikan.', 'நன்றி. புகாரளிக்கப்பட்ட குறிப்புகள் மறைக்கப்படும்.'],
  'Reported closed': ['已报告关闭', 'Dilaporkan tutup', 'மூடியதாக அறிவிக்கப்பட்டது'],
  'Reported. Thanks! It shows for others once another rider confirms.': ['已报告，谢谢！另一位骑士确认后会显示给其他人。', 'Dilaporkan. Terima kasih! Ia dipapar selepas penunggang lain mengesahkan.', 'அறிவிக்கப்பட்டது. நன்றி! இன்னொருவர் உறுதிப்படுத்திய பின் காட்டப்படும்.'],
  'Parking info isn’t available right now.': ['暂时无法获取停车信息。', 'Maklumat parkir tiada sekarang.', 'வாகன நிறுத்தத் தகவல் இப்போது இல்லை.'],
  'Car parks nearby are full right now.': ['附近的停车场现在都满了。', 'Tempat letak kereta berhampiran penuh sekarang.', 'அருகிலுள்ள நிறுத்துமிடங்கள் இப்போது நிரம்பியுள்ளன.'],
  'Checking free lots…': ['查看空位中…', 'Menyemak petak kosong…', 'காலி இடங்களைச் சரிபார்க்கிறது…'],
  'Bus times aren’t available right now': ['暂时无法获取巴士时间', 'Masa bas tiada sekarang', 'பேருந்து நேரம் இப்போது கிடைக்கவில்லை'],
  'Live bus times aren’t available right now. Try again in a few minutes.': ['暂时无法获取实时巴士时间，请几分钟后再试。', 'Masa bas langsung tiada sekarang. Cuba lagi sebentar.', 'நேரடிப் பேருந்து நேரம் இப்போது இல்லை. சில நிமிடங்களில் முயற்சிக்கவும்.'],
  'Checking buses…': ['查看巴士中…', 'Menyemak bas…', 'பேருந்துகளைச் சரிபார்க்கிறது…'],
  'No buses running now': ['现在没有巴士', 'Tiada bas sekarang', 'இப்போது பேருந்துகள் இல்லை'],
  'Arr': ['到站', 'Tiba', 'வருகிறது'],
  'Live traffic camera': ['实时交通摄像头', 'Kamera trafik langsung', 'நேரடிப் போக்குவரத்துக் கேமரா'],
  'Loading photo…': ['照片加载中…', 'Memuatkan foto…', 'படம் ஏற்றுகிறது…'],
  'This camera’s photo isn’t available right now': ['这个摄像头的照片暂时不可用', 'Foto kamera ini tiada sekarang', 'இந்தக் கேமரா படம் இப்போது இல்லை'],
  'Bus stop shelter': ['巴士站避雨亭', 'Bumbung perhentian bas', 'பேருந்து நிறுத்தக் கூரை'],
  'Bus stop shelter, cover from rain': ['巴士站避雨亭，可以避雨', 'Bumbung perhentian bas, tempat berteduh', 'பேருந்து நிறுத்தக் கூரை, மழையிலிருந்து பாதுகாப்பு'],
  'Covered shelter, cover from rain': ['有盖避雨处', 'Tempat berbumbung, berteduh dari hujan', 'கூரையுள்ள இடம், மழையிலிருந்து பாதுகாப்பு'],
  'Shelter': ['避雨处', 'Tempat berteduh', 'ஒதுங்குமிடம்'],
  'Public toilet': ['公共厕所', 'Tandas awam', 'பொதுக் கழிப்பறை'],
  'Drinking water tap or fountain': ['饮用水龙头或饮水机', 'Paip atau pancuran air minuman', 'குடிநீர்க் குழாய்'],
  'Sheltered': ['有遮盖', 'Berbumbung', 'கூரையுள்ளது'],
  'Not sheltered': ['无遮盖', 'Tidak berbumbung', 'கூரை இல்லை'],
  'Bicycle shop': ['自行车店', 'Kedai basikal', 'சைக்கிள் கடை'],
  'Bicycle repair station': ['自行车维修站', 'Stesen baiki basikal', 'சைக்கிள் பழுதுபார்க்கும் நிலையம்'],
  'Repair station': ['维修站', 'Stesen baiki', 'பழுதுபார்க்கும் நிலையம்'],
  'Free': ['免费', 'Percuma', 'இலவசம்'],
  'Paid': ['付费', 'Berbayar', 'கட்டணம்'],

  // ---- route card ----
  'From': ['从', 'Dari', 'இருந்து'],
  'To': ['到', 'Ke', 'வரை'],
  'My location': ['我的位置', 'Lokasi saya', 'என் இருப்பிடம்'],
  'Walk': ['步行', 'Jalan kaki', 'நடை'],
  'Bicycle': ['自行车', 'Basikal', 'சைக்கிள்'],
  'E-bike': ['电动自行车', 'Basikal elektrik', 'மின் சைக்கிள்'],
  'Motorcycle': ['摩托车', 'Motosikal', 'மோட்டார் சைக்கிள்'],
  'Car': ['汽车', 'Kereta', 'கார்'],
  '▶ Start ride': ['▶ 开始导航', '▶ Mula perjalanan', '▶ பயணத்தைத் தொடங்கு'],
  'Location is off for this site.': ['此网站的定位已关闭。', 'Lokasi dimatikan untuk laman ini.', 'இந்தத் தளத்திற்கு இருப்பிடம் அணைக்கப்பட்டுள்ளது.'],
  'Could not get your location.': ['无法获取你的位置。', 'Tidak dapat mendapatkan lokasi anda.', 'உங்கள் இருப்பிடத்தைப் பெற முடியவில்லை.'],
  'This browser cannot share your location.': ['此浏览器无法分享你的位置。', 'Pelayar ini tidak dapat berkongsi lokasi anda.', 'இந்த உலாவியால் உங்கள் இருப்பிடத்தைப் பகிர முடியாது.'],
  'Your location seems to be outside Singapore.': ['你的位置似乎在新加坡以外。', 'Lokasi anda nampaknya di luar Singapura.', 'உங்கள் இருப்பிடம் சிங்கப்பூருக்கு வெளியே இருப்பது போல் தெரிகிறது.'],
  'You can still use RiderKaki: choose where you are starting from instead.': ['你仍然可以使用 RiderKaki：请改为选择出发地点。', 'Anda masih boleh guna RiderKaki: pilih tempat anda bermula.', 'நீங்கள் RiderKaki-ஐப் பயன்படுத்தலாம்: தொடங்கும் இடத்தைத் தேர்ந்தெடுக்கவும்.'],
  '📍 Pick my start on the map': ['📍 在地图上选择出发点', '📍 Pilih tempat mula di peta', '📍 வரைபடத்தில் தொடக்கத்தைத் தேர்ந்தெடு'],
  'Search for it': ['搜索地点', 'Cari tempat', 'தேடு'],
  'Where are you starting from?': ['你从哪里出发？', 'Anda bermula dari mana?', 'எங்கிருந்து தொடங்குகிறீர்கள்?'],
  'Move the map so the pin sits on your starting spot, then tap Use this spot.': ['移动地图，让图钉对准你的出发点，然后点“使用此位置”。', 'Gerakkan peta supaya pin berada di tempat mula anda, kemudian ketik Guna tempat ini.', 'குறி உங்கள் தொடக்க இடத்தில் இருக்குமாறு வரைபடத்தை நகர்த்தி, இந்த இடத்தைப் பயன்படுத்து என்பதைத் தட்டவும்.'],
  'About RiderKaki': ['关于 RiderKaki', 'Tentang RiderKaki', 'RiderKaki பற்றி'],
  'Offline map': ['离线地图', 'Peta luar talian', 'ஆஃப்லைன் வரைபடம்'],
  '⬇️ Save Singapore map': ['⬇️ 保存新加坡地图', '⬇️ Simpan peta Singapura', '⬇️ சிங்கப்பூர் வரைபடத்தைச் சேமி'],
  'Update': ['更新', 'Kemas kini', 'புதுப்பி'],
  'Save the whole Singapore map on this phone so it still shows with no internet. It is a large download (tens of MB): use Wi-Fi. Search, routes and live info still need internet.': ['把整个新加坡地图保存在手机上，没有网络也能显示。下载量较大（几十 MB）：请使用 Wi-Fi。搜索、路线和实时信息仍需要网络。', 'Simpan seluruh peta Singapura dalam telefon ini supaya masih dipaparkan tanpa internet. Muat turun besar (puluhan MB): guna Wi-Fi. Carian, laluan dan maklumat langsung masih perlukan internet.', 'முழு சிங்கப்பூர் வரைபடத்தையும் இந்தத் தொலைபேசியில் சேமிக்கவும்; இணையம் இல்லாமலும் தெரியும். பெரிய பதிவிறக்கம் (பல பத்து MB): Wi-Fi பயன்படுத்தவும். தேடல், பாதைகள், நேரடித் தகவல்களுக்கு இணையம் தேவை.'],
  'Start from my location': ['从我的位置出发', 'Mula dari lokasi saya', 'என் இருப்பிடத்திலிருந்து தொடங்கு'],
  'Clear': ['清除', 'Kosongkan', 'அழி'],
  'Best route': ['最佳路线', 'Laluan terbaik', 'சிறந்த வழி'],
  'Most on paths': ['最多走车道', 'Paling banyak di laluan', 'அதிகம் பாதைகளில்'],
  'Fastest': ['最快', 'Terpantas', 'வேகமானது'],
  'on paths': ['在自行车道', 'di laluan', 'பாதைகளில்'],
  'cycling path or park connector': ['自行车道或公园连道', 'laluan basikal atau penghubung taman', 'சைக்கிள் பாதை அல்லது பூங்கா இணைப்பு'],
  'road or footpath': ['马路或人行道', 'jalan raya atau laluan pejalan kaki', 'சாலை அல்லது நடைபாதை'],
  'push your bike': ['推车', 'tolak basikal', 'சைக்கிளைத் தள்ளவும்'],
  'E-bike routes avoid footpaths, where e-bikes are not allowed.': ['电动自行车路线避开人行道，人行道不允许电动自行车。', 'Laluan basikal elektrik elak laluan pejalan kaki, yang tidak dibenarkan.', 'மின் சைக்கிள் வழிகள் நடைபாதைகளைத் தவிர்க்கும்.'],
  'Screen stays on while this route is showing': ['显示路线时屏幕保持亮着', 'Skrin kekal hidup semasa laluan dipapar', 'வழி காட்டும்போது திரை அணையாது'],
  'Finding your location…': ['正在找你的位置…', 'Mencari lokasi anda…', 'உங்கள் இருப்பிடத்தைத் தேடுகிறது…'],
  'Finding you…': ['正在找你…', 'Mencari anda…', 'உங்களைத் தேடுகிறது…'],
  'Could not find your location': ['找不到你的位置', 'Tidak dapat cari lokasi anda', 'உங்கள் இருப்பிடம் கிடைக்கவில்லை'],
  'Could not get your location. Check that location is on, then try again.': ['无法获取你的位置。请确认定位已开启，然后再试。', 'Tidak dapat lokasi anda. Pastikan lokasi dihidupkan, kemudian cuba lagi.', 'இருப்பிடம் கிடைக்கவில்லை. இருப்பிடம் இயக்கத்தில் உள்ளதா எனப் பார்த்து மீண்டும் முயற்சிக்கவும்.'],
  'Location is blocked. Allow location for this site in your browser settings, then try again.': ['定位被阻止。请在浏览器设置中允许本网站使用定位，然后再试。', 'Lokasi disekat. Benarkan lokasi untuk laman ini dalam tetapan pelayar, kemudian cuba lagi.', 'இருப்பிடம் தடுக்கப்பட்டுள்ளது. உலாவி அமைப்பில் அனுமதித்து மீண்டும் முயற்சிக்கவும்.'],
  'Location is blocked. Allow location for this site in your browser settings, then tap Start ride again.': ['定位被阻止。请在浏览器设置中允许定位，然后再点“开始导航”。', 'Lokasi disekat. Benarkan lokasi dalam tetapan pelayar, kemudian ketik Mula perjalanan.', 'இருப்பிடம் தடுக்கப்பட்டுள்ளது. அனுமதித்து மீண்டும் பயணத்தைத் தொடங்கவும்.'],
  'You seem to be outside Singapore': ['你好像不在新加坡', 'Anda nampaknya di luar Singapura', 'நீங்கள் சிங்கப்பூருக்கு வெளியே இருப்பது போல் தெரிகிறது'],
  'Your location seems to be outside Singapore.': ['你的位置好像在新加坡以外。', 'Lokasi anda nampaknya di luar Singapura.', 'உங்கள் இருப்பிடம் சிங்கப்பூருக்கு வெளியே உள்ளது போல் தெரிகிறது.'],
  'Message customer': ['给顾客发信息', 'Mesej pelanggan', 'வாடிக்கையாளருக்குச் செய்தி'],
  '💬 Message customer': ['💬 给顾客发信息', '💬 Mesej pelanggan', '💬 வாடிக்கையாளருக்குச் செய்தி'],
  'Tap a message. It opens WhatsApp or your messaging app, ready to send.': ['点一条信息，会打开WhatsApp或其他通讯应用，可以直接发送。', 'Ketik mesej. Ia buka WhatsApp atau aplikasi mesej anda, sedia dihantar.', 'ஒரு செய்தியைத் தட்டவும். WhatsApp திறக்கும், அனுப்பத் தயாராக.'],
  'Hi! I’ve reached downstairs 👋': ['你好！我到楼下了 👋', 'Hai! Saya dah sampai di bawah 👋', 'வணக்கம்! கீழே வந்துவிட்டேன் 👋'],
  'Hi! I’m here. Which lift lobby or block should I go to?': ['你好！我到了。我应该去哪个电梯厅或哪座？', 'Hai! Saya dah sampai. Lobi lif atau blok mana?', 'வணக்கம்! வந்துவிட்டேன். எந்த லிஃப்ட் அல்லது பிளாக்?'],
  'Hi! Can you come down to collect? Thank you 🙏': ['你好！可以下来拿吗？谢谢 🙏', 'Hai! Boleh turun ambil? Terima kasih 🙏', 'வணக்கம்! கீழே வந்து வாங்க முடியுமா? நன்றி 🙏'],
  'Sorry, stuck in traffic. About 5 more minutes 🙏': ['不好意思，塞车了。大约再5分钟 🙏', 'Maaf, terperangkap dalam kesesakan. Lagi 5 minit 🙏', 'மன்னிக்கவும், போக்குவரத்து நெரிசல். இன்னும் 5 நிமிடம் 🙏'],
  'Hi! I can’t find the place. Can you call me?': ['你好！我找不到地方，可以打给我吗？', 'Hai! Saya tak jumpa tempat. Boleh telefon saya?', 'வணக்கம்! இடம் கிடைக்கவில்லை. என்னை அழைக்க முடியுமா?'],

  // ---- riding ----
  'End': ['结束', 'Tamat', 'முடி'],
  'End ride': ['结束导航', 'Tamat perjalanan', 'பயணத்தை முடி'],
  'Riding. Tap End to stop.': ['导航中。点“结束”停止。', 'Sedang menunggang. Ketik Tamat untuk berhenti.', 'பயணத்தில். நிறுத்த "முடி" தட்டவும்.'],
  'Waiting for GPS…': ['等待GPS信号…', 'Menunggu GPS…', 'GPS-க்காகக் காத்திருக்கிறது…'],
  'GPS signal is weak. Still trying…': ['GPS信号弱，仍在尝试…', 'Isyarat GPS lemah. Masih mencuba…', 'GPS சமிக்ஞை பலவீனம். முயற்சிக்கிறது…'],
  'You are off the route': ['你偏离了路线', 'Anda terkeluar dari laluan', 'நீங்கள் வழியிலிருந்து விலகியுள்ளீர்கள்'],
  'Rerouting from where you are…': ['从你现在的位置重新规划…', 'Mencari laluan baru dari lokasi anda…', 'நீங்கள் இருக்கும் இடத்திலிருந்து புதிய வழி…'],
  '◎ Re-centre': ['◎ 回到中心', '◎ Pusatkan semula', '◎ மையப்படுத்து'],
  'Search for a new destination': ['搜索新的目的地', 'Cari destinasi baru', 'புதிய இலக்கைத் தேடு'],
  'Turn voice directions off': ['关闭语音导航', 'Matikan arahan suara', 'குரல் வழிகாட்டலை நிறுத்து'],
  'Turn voice directions on': ['开启语音导航', 'Hidupkan arahan suara', 'குரல் வழிகாட்டலை இயக்கு'],
  'Then': ['然后', 'Kemudian', 'பிறகு'],
  'Continue to your destination': ['继续前往目的地', 'Terus ke destinasi anda', 'இலக்கை நோக்கித் தொடரவும்'],
  'Arrive at your destination': ['到达目的地', 'Tiba di destinasi anda', 'இலக்கை அடையவும்'],
  'You have arrived': ['你已到达', 'Anda sudah sampai', 'நீங்கள் வந்தடைந்தீர்கள்'],
  'Parked 🅿️': ['已停车 🅿️', 'Sudah parkir 🅿️', 'நிறுத்தப்பட்டது 🅿️'],
  'Wait here till the rain eases': ['在这里等雨变小', 'Tunggu di sini sampai hujan reda', 'மழை குறையும் வரை இங்கே காத்திருக்கவும்'],
  'Take cover': ['去避雨', 'Berteduh', 'ஒதுங்கவும்'],
  'Cover from the rain': ['避雨处', 'Tempat berteduh', 'மழையிலிருந்து ஒதுங்குமிடம்'],
  'Dismiss': ['关闭', 'Tutup', 'மூடு'],
  'Dismiss alert': ['关闭提醒', 'Tutup amaran', 'எச்சரிக்கையை மூடு'],
  'Dismiss alerts': ['关闭提醒', 'Tutup amaran', 'எச்சரிக்கைகளை மூடு'],
  'Show alert details': ['显示提醒详情', 'Tunjuk butiran amaran', 'எச்சரிக்கை விவரங்கள்'],
  '🔦 It’s dark: front white light and rear red light on': ['🔦 天黑了：请打开前白灯和后红灯', '🔦 Hari gelap: hidupkan lampu putih depan dan merah belakang', '🔦 இருட்டாக உள்ளது: முன் வெள்ளை, பின் சிவப்பு விளக்குகளை இயக்கவும்'],
  'Heavy rain': ['大雨', 'Hujan lebat', 'கனமழை'],
  'Showers': ['阵雨', 'Hujan', 'மழைத்தூறல்'],
  'Storms': ['雷雨', 'Ribut petir', 'இடியுடன் மழை'],
  'High heat': ['高温', 'Panas tinggi', 'அதிக வெப்பம்'],
  'On the road': ['在马路上', 'Di jalan raya', 'சாலையில்'],
  'Footpath': ['人行道', 'Laluan pejalan kaki', 'நடைபாதை'],
  'Walkers only': ['只限步行', 'Pejalan kaki sahaja', 'நடப்பவர்கள் மட்டும்'],
  'keep left, helmet on': ['靠左，戴头盔', 'ikut kiri, pakai topi keledar', 'இடதுபுறம், தலைக்கவசம் அணியவும்'],
  'max 10 km/h, give way to walkers': ['最高时速10公里，礼让行人', 'maks 10 km/j, beri laluan kepada pejalan kaki', 'அதிகபட்சம் 10 கி.மீ/ம, நடப்பவர்களுக்கு வழிவிடவும்'],
  'get off and push your bike': ['下车推行', 'turun dan tolak basikal', 'இறங்கித் தள்ளிச் செல்லவும்'],
  'Traffic light crossing': ['红绿灯过路处', 'Lintasan lampu isyarat', 'சிக்னல் கடக்குமிடம்'],
  'Bicycle crossing': ['自行车过路处', 'Lintasan basikal', 'சைக்கிள் கடக்குமிடம்'],
  'Zebra crossing': ['斑马线', 'Lintasan zebra', 'வரிக்குதிரைக் கடவை'],
  'wait for the green man': ['等绿灯行人信号', 'tunggu lampu hijau', 'பச்சை விளக்குக்குக் காத்திருக்கவும்'],
  'ride across on the green bicycle': ['绿色自行车信号亮时骑过去', 'lintas bila lampu basikal hijau', 'பச்சை சைக்கிள் விளக்கில் கடக்கவும்'],
  'slow down, stop and look': ['减速，停下来看清楚', 'perlahan, berhenti dan lihat', 'மெதுவாக, நின்று பார்க்கவும்'],
  'Path blocked': ['道路堵塞', 'Laluan tersekat', 'பாதை அடைக்கப்பட்டுள்ளது'],
  'Works or construction': ['施工', 'Kerja pembinaan', 'கட்டுமானப் பணி'],
  'Tree roots or bumpy path': ['树根或路面不平', 'Akar pokok atau laluan beralun', 'மர வேர்கள் அல்லது கரடுமுரடான பாதை'],
  'Flooded': ['水浸', 'Banjir', 'வெள்ளம்'],
  'Other problem': ['其他问题', 'Masalah lain', 'வேறு பிரச்சினை'],
  'Still there': ['还在', 'Masih ada', 'இன்னும் உள்ளது'],
  'Cleared': ['已清除', 'Sudah dibersihkan', 'சரிசெய்யப்பட்டது'],
  'Use this spot': ['用这个位置', 'Guna lokasi ini', 'இந்த இடத்தைப் பயன்படுத்து'],

  // ---- welcome, install, about ----
  'A free map for every rider in Singapore: bicycles, e-bikes, motorcycles and cars.': ['为新加坡每一位骑士而设的免费地图：自行车、电动自行车、摩托车和汽车。', 'Peta percuma untuk setiap penunggang di Singapura: basikal, basikal elektrik, motosikal dan kereta.', 'சிங்கப்பூரில் ஒவ்வொரு ஓட்டுநருக்குமான இலவச வரைபடம்: சைக்கிள், மின் சைக்கிள், மோட்டார் சைக்கிள், கார்.'],
  'What do you ride?': ['你骑什么？', 'Anda tunggang apa?', 'நீங்கள் எதை ஓட்டுகிறீர்கள்?'],
  'What it does': ['功能', 'Apa yang ia buat', 'இது என்ன செய்யும்'],
  'Search anything': ['搜索任何地方', 'Cari apa sahaja', 'எதையும் தேடுங்கள்'],
  'Places, postal codes, shops and food, plus places added by riders.': ['地点、邮区编号、商店和美食，还有骑士添加的地点。', 'Tempat, poskod, kedai dan makanan, serta tempat ditambah penunggang.', 'இடங்கள், அஞ்சல் குறியீடுகள், கடைகள், உணவு, ஓட்டுநர்கள் சேர்த்த இடங்கள்.'],
  'Routes with voice': ['语音导航路线', 'Laluan dengan suara', 'குரல் வழிகாட்டலுடன் வழிகள்'],
  'Spoken directions. Cyclists see how much of a route is on cycling paths.': ['语音指示方向。骑自行车的人可以看到路线有多少在自行车道上。', 'Arahan suara. Penunggang basikal boleh lihat berapa banyak laluan di laluan basikal.', 'பேசும் வழிகாட்டல். சைக்கிள் பாதையில் எவ்வளவு என்று காட்டும்.'],
  'Rain and heat alerts': ['下雨和高温提醒', 'Amaran hujan dan panas', 'மழை, வெப்ப எச்சரிக்கைகள்'],
  'Know before the rain hits, and when to drink water.': ['下雨前先知道，也提醒你什么时候喝水。', 'Tahu sebelum hujan turun, dan bila perlu minum air.', 'மழைக்கு முன் தெரிந்துகொள்ளுங்கள், எப்போது தண்ணீர் குடிக்க வேண்டும் என்றும்.'],
  'Parking and more': ['停车和更多', 'Parkir dan lagi', 'வாகன நிறுத்தம் மற்றும் பல'],
  'Live free lots, toilets, water and shelters on the map.': ['地图上显示实时空位、厕所、饮用水和避雨处。', 'Petak kosong langsung, tandas, air dan tempat berteduh di peta.', 'நேரடிக் காலி இடங்கள், கழிப்பறைகள், தண்ணீர், ஒதுங்குமிடங்கள்.'],
  'Your location stays on your phone. It is used to show where you are and guide you, and is never stored.': ['你的位置只留在你的手机上，只用来显示你在哪里和导航，从不保存。', 'Lokasi anda kekal dalam telefon anda. Ia digunakan untuk tunjuk arah dan tidak pernah disimpan.', 'உங்கள் இருப்பிடம் உங்கள் தொலைபேசியில் மட்டுமே. வழிகாட்ட மட்டுமே, சேமிக்கப்படாது.'],
  'Your location stays on your phone and is never stored.': ['你的位置只留在你的手机上，从不保存。', 'Lokasi anda kekal dalam telefon anda dan tidak pernah disimpan.', 'உங்கள் இருப்பிடம் உங்கள் தொலைபேசியில் மட்டுமே, சேமிக்கப்படாது.'],
  'Allow location': ['允许定位', 'Benarkan lokasi', 'இருப்பிடத்தை அனுமதி'],
  'Not now': ['以后再说', 'Bukan sekarang', 'இப்போது வேண்டாம்'],
  'Add to home screen': ['添加到主屏幕', 'Tambah ke skrin utama', 'முகப்புத் திரையில் சேர்'],
  'Install RiderKaki on your phone': ['把RiderKaki安装到手机', 'Pasang RiderKaki di telefon anda', 'RiderKaki-ஐ உங்கள் தொலைபேசியில் நிறுவவும்'],
  'You can allow location later in your browser settings.': ['你可以稍后在浏览器设置中允许定位。', 'Anda boleh benarkan lokasi kemudian dalam tetapan pelayar.', 'பின்னர் உலாவி அமைப்பில் இருப்பிடத்தை அனுமதிக்கலாம்.'],
  'Your privacy': ['你的隐私', 'Privasi anda', 'உங்கள் தனியுரிமை'],
  'Credits': ['数据来源', 'Kredit', 'நன்றிகள்'],
  'Map and data credits': ['地图和数据来源', 'Kredit peta dan data', 'வரைபட, தரவு மூலங்கள்'],
  'Free to use': ['免费使用', 'Percuma digunakan', 'இலவசமாகப் பயன்படுத்தலாம்'],
  'Saved and recent places, and your settings, are kept on your phone only.': ['已保存和最近的地点以及你的设置只保存在你的手机上。', 'Tempat disimpan dan terkini, serta tetapan anda, hanya dalam telefon anda.', 'சேமித்த இடங்களும் அமைப்புகளும் உங்கள் தொலைபேசியில் மட்டுமே.'],
  'Questions or problems? Use Send feedback and leave a way to reach you.': ['有问题？请用“发送意见”，并留下联系方式。', 'Ada soalan atau masalah? Guna Hantar maklum balas dan tinggalkan cara hubungi anda.', 'கேள்விகள்? "கருத்து அனுப்பு" பயன்படுத்தி தொடர்பு விவரம் தரவும்.'],

  // ---- feedback, add place, reports ----
  'Your feedback': ['你的意见', 'Maklum balas anda', 'உங்கள் கருத்து'],
  'What should we add?': ['我们应该加什么？', 'Apa patut kami tambah?', 'என்ன சேர்க்க வேண்டும்?'],
  'What went wrong?': ['出了什么问题？', 'Apa yang tak kena?', 'என்ன தவறு நடந்தது?'],
  'How can we reply? (optional)': ['怎么回复你？（可选）', 'Bagaimana kami balas? (pilihan)', 'எப்படிப் பதிலளிப்பது? (விருப்பம்)'],
  'Telegram, phone or email (optional)': ['Telegram、电话或电邮（可选）', 'Telegram, telefon atau e-mel (pilihan)', 'Telegram, தொலைபேசி அல்லது மின்னஞ்சல் (விருப்பம்)'],
  'Thanks for your feedback!': ['谢谢你的意见！', 'Terima kasih atas maklum balas anda!', 'உங்கள் கருத்துக்கு நன்றி!'],
  'Please write a message.': ['请写一条信息。', 'Sila tulis mesej.', 'ஒரு செய்தி எழுதவும்.'],
  'Please write a little more.': ['请多写一点。', 'Sila tulis lebih sedikit.', 'இன்னும் கொஞ்சம் எழுதவும்.'],
  'Please give the place a name.': ['请给这个地点一个名字。', 'Sila beri nama tempat ini.', 'இடத்திற்குப் பெயர் கொடுக்கவும்.'],
  'Please pick what the problem is.': ['请选择是什么问题。', 'Sila pilih apa masalahnya.', 'பிரச்சினை என்ன எனத் தேர்ந்தெடுக்கவும்.'],
  'Name': ['名称', 'Nama', 'பெயர்'],
  'Type': ['类型', 'Jenis', 'வகை'],
  'Details (optional)': ['详情（可选）', 'Butiran (pilihan)', 'விவரங்கள் (விருப்பம்)'],
  'Added. Thank you!': ['已添加，谢谢！', 'Ditambah. Terima kasih!', 'சேர்க்கப்பட்டது. நன்றி!'],
  'Added by riders': ['骑士添加', 'Ditambah penunggang', 'ஓட்டுநர்கள் சேர்த்தது'],
  'Move the map so the pin sits exactly on the place, then tap Use this spot.': ['移动地图让图钉对准地点，然后点“用这个位置”。', 'Gerakkan peta supaya pin tepat di tempat itu, kemudian ketik Guna lokasi ini.', 'பின் சரியாக இடத்தில் இருக்கும்படி நகர்த்தி, "இந்த இடத்தைப் பயன்படுத்து" தட்டவும்.'],
  'Move the map so the pin sits on the problem, then tap Use this spot.': ['移动地图让图钉对准问题地点，然后点“用这个位置”。', 'Gerakkan peta supaya pin di tempat masalah, kemudian ketik Guna lokasi ini.', 'பின் பிரச்சினையின் மேல் இருக்கும்படி நகர்த்தி, தட்டவும்.'],
  'Report a path problem': ['报告道路问题', 'Lapor masalah laluan', 'பாதை பிரச்சினையைப் புகாரளி'],
  'What’s the problem?': ['是什么问题？', 'Apa masalahnya?', 'என்ன பிரச்சினை?'],
  'Path problem': ['道路问题', 'Masalah laluan', 'பாதை பிரச்சினை'],
  'Are you there now? Your answer keeps the map right for other riders.': ['你现在在那里吗？你的回答能让地图对其他骑士更准确。', 'Anda di sana sekarang? Jawapan anda bantu penunggang lain.', 'நீங்கள் இப்போது அங்கே இருக்கிறீர்களா? உங்கள் பதில் மற்றவர்களுக்கு உதவும்.'],
  'Reported. Thank you for looking out for other riders!': ['已报告，谢谢你照顾其他骑士！', 'Dilaporkan. Terima kasih kerana prihatin!', 'அறிவிக்கப்பட்டது. மற்றவர்களைக் கவனித்ததற்கு நன்றி!'],
  'Thanks! It stays on the map for another 7 days.': ['谢谢！它会在地图上再保留7天。', 'Terima kasih! Ia kekal di peta 7 hari lagi.', 'நன்றி! இன்னும் 7 நாட்கள் வரைபடத்தில் இருக்கும்.'],
  'Thanks! It goes once another rider says it’s cleared.': ['谢谢！另一位骑士也说已清除后就会移除。', 'Terima kasih! Ia hilang bila penunggang lain kata sudah bersih.', 'நன்றி! இன்னொருவர் சரியானது என்றதும் நீக்கப்படும்.'],
  'That problem has been cleared': ['这个问题已经清除了', 'Masalah itu sudah selesai', 'அந்தப் பிரச்சினை சரிசெய்யப்பட்டது'],
  'You may need to find a way round.': ['你可能需要绕路。', 'Anda mungkin perlu cari jalan lain.', 'வேறு வழியைத் தேட வேண்டியிருக்கலாம்.'],
  'Thanks for sharing! 🙏': ['谢谢分享！🙏', 'Terima kasih kerana berkongsi! 🙏', 'பகிர்ந்ததற்கு நன்றி! 🙏'],
  '🤝 Know a rider? Invite a kaki': ['🤝 认识其他骑士？邀请朋友', '🤝 Kenal penunggang lain? Ajak kawan', '🤝 ஓட்டுநரைத் தெரியுமா? அழைக்கவும்'],
  'Recent places cleared': ['已清除最近的地点', 'Tempat terkini dikosongkan', 'சமீபத்திய இடங்கள் அழிக்கப்பட்டன'],
  'Clear all recent places': ['清除所有最近的地点', 'Kosongkan semua tempat terkini', 'அனைத்தையும் அழி'],
  'Removed': ['已移除', 'Dibuang', 'நீக்கப்பட்டது'],
  'Reload': ['重新加载', 'Muat semula', 'மீண்டும் ஏற்று'],
  "The map didn't load. Check your internet connection, then try again.": ['地图没有加载。请检查网络，然后再试。', 'Peta tidak dimuatkan. Periksa sambungan internet, kemudian cuba lagi.', 'வரைபடம் ஏறவில்லை. இணையத்தைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.'],

  // ---- NEA weather words ----
  'Fair': ['天晴', 'Cerah', 'தெளிவான வானம்'],
  'Fair (Day)': ['天晴', 'Cerah', 'தெளிவான வானம்'],
  'Fair (Night)': ['天晴', 'Cerah', 'தெளிவான வானம்'],
  'Fair & Warm': ['晴朗温暖', 'Cerah dan panas', 'தெளிவான, சூடான வானிலை'],
  'Partly Cloudy': ['局部多云', 'Berawan sebahagian', 'ஓரளவு மேகமூட்டம்'],
  'Partly Cloudy (Day)': ['局部多云', 'Berawan sebahagian', 'ஓரளவு மேகமூட்டம்'],
  'Partly Cloudy (Night)': ['局部多云', 'Berawan sebahagian', 'ஓரளவு மேகமூட்டம்'],
  'Cloudy': ['多云', 'Berawan', 'மேகமூட்டம்'],
  'Hazy': ['烟霾', 'Berjerebu', 'புகைமூட்டம்'],
  'Windy': ['大风', 'Berangin', 'பலத்த காற்று'],
  'Light Rain': ['小雨', 'Hujan renyai', 'லேசான மழை'],
  'Moderate Rain': ['中雨', 'Hujan sederhana', 'மிதமான மழை'],
  'Heavy Rain': ['大雨', 'Hujan lebat', 'கனமழை'],
  'Passing Showers': ['短暂阵雨', 'Hujan sekejap', 'சிறிது நேர மழை'],
  'Light Showers': ['小阵雨', 'Hujan renyai', 'லேசான தூறல்'],
  'Heavy Showers': ['大阵雨', 'Hujan lebat', 'கனமான மழை'],
  'Thundery Showers': ['雷阵雨', 'Hujan ribut petir', 'இடியுடன் மழை'],
  'Heavy Thundery Showers': ['大雷阵雨', 'Hujan ribut petir lebat', 'கனமான இடிமழை'],
  'Heavy Thundery Showers with Gusty Winds': ['大雷阵雨伴有强风', 'Hujan ribut petir lebat dengan angin kencang', 'பலத்த காற்றுடன் கனமான இடிமழை'],

  // ---- spoken sentences (each one ends without its full stop) ----
  'Starting ride': ['开始导航', 'Mula perjalanan', 'பயணம் தொடங்குகிறது'],
  'Rerouting': ['重新规划路线', 'Mencari laluan baru', 'புதிய வழி'],
  'Voice on': ['语音已开启', 'Suara dihidupkan', 'குரல் இயக்கத்தில்'],
  'You have reached the car park': ['你已到达停车场', 'Anda sudah sampai di tempat letak kenderaan', 'வாகன நிறுத்துமிடத்தை அடைந்தீர்கள்'],
  'You have reached cover': ['你已到达避雨处', 'Anda sudah sampai di tempat berteduh', 'ஒதுங்குமிடத்தை அடைந்தீர்கள்'],
  'Please avoid the area': ['请避开该地区', 'Sila elakkan kawasan itu', 'அந்தப் பகுதியைத் தவிர்க்கவும்'],
  'High heat stress': ['高温', 'Tekanan haba tinggi', 'அதிக வெப்ப அழுத்தம்'],
  'Remember to drink water': ['记得喝水', 'Ingat minum air', 'தண்ணீர் குடிக்க மறக்காதீர்கள்'],
  'Take care': ['请小心', 'Berhati-hati', 'கவனமாக இருங்கள்'],
  'Please get off and push your bike': ['请下车推行', 'Sila turun dan tolak basikal', 'இறங்கி சைக்கிளைத் தள்ளவும்'],
  'Keep to 10 kilometres an hour and give way to people walking': ['请保持时速10公里，并礼让行人', 'Kekal 10 kilometer sejam dan beri laluan kepada pejalan kaki', 'மணிக்கு 10 கிலோமீட்டர் வேகத்தில், நடப்பவர்களுக்கு வழிவிடவும்'],
  'Keep left and wear your helmet': ['请靠左并戴好头盔', 'Ikut kiri dan pakai topi keledar', 'இடதுபுறம் சென்று தலைக்கவசம் அணியவும்'],
  'Traffic light crossing ahead': ['前方有红绿灯过路处', 'Lintasan lampu isyarat di hadapan', 'முன்னால் சிக்னல் கடக்குமிடம்'],
  'Slow down and wait for the green man': ['请减速，等绿灯行人信号', 'Perlahan dan tunggu lampu hijau', 'மெதுவாகச் சென்று பச்சை விளக்குக்குக் காத்திருக்கவும்'],
  'Bicycle crossing ahead': ['前方有自行车过路处', 'Lintasan basikal di hadapan', 'முன்னால் சைக்கிள் கடக்குமிடம்'],
  'Wait for the green bicycle, then ride across': ['等绿色自行车信号，然后骑过去', 'Tunggu lampu basikal hijau, kemudian lintas', 'பச்சை சைக்கிள் விளக்கு வந்ததும் கடக்கவும்'],
  'Zebra crossing ahead': ['前方有斑马线', 'Lintasan zebra di hadapan', 'முன்னால் வரிக்குதிரைக் கடவை'],
  'Slow down, stop and look before crossing': ['请减速，过马路前停下来看清楚', 'Perlahan, berhenti dan lihat sebelum melintas', 'மெதுவாக, கடக்கும் முன் நின்று பார்க்கவும்'],
  'path blocked': ['道路堵塞', 'laluan tersekat', 'பாதை அடைப்பு'],
  'works on the path': ['道路施工', 'kerja di laluan', 'பாதையில் பணிகள்'],
  'tree roots or a bumpy path': ['树根或路面不平', 'akar pokok atau laluan beralun', 'மர வேர்கள் அல்லது கரடுமுரடான பாதை'],
  'a flooded path': ['道路水浸', 'laluan banjir', 'வெள்ளம் நிறைந்த பாதை'],
  'a problem on the path': ['道路有问题', 'masalah di laluan', 'பாதையில் பிரச்சினை']
};

const pick = (i, arr) => arr[i];
const SIDE = { left: ['左', 'kiri', 'இடது'], right: ['右', 'kanan', 'வலது'] };
const COMPASS = { north: ['北', 'utara', 'வடக்கு'], south: ['南', 'selatan', 'தெற்கு'], east: ['东', 'timur', 'கிழக்கு'], west: ['西', 'barat', 'மேற்கு'],
  northeast: ['东北', 'timur laut', 'வடகிழக்கு'], northwest: ['西北', 'barat laut', 'வடமேற்கு'], southeast: ['东南', 'tenggara', 'தென்கிழக்கு'], southwest: ['西南', 'barat daya', 'தென்மேற்கு'] };
const MODE_WORDS = { 'on foot': ['步行', 'berjalan kaki', 'நடந்து'], 'by bicycle': ['骑自行车', 'dengan basikal', 'சைக்கிளில்'],
  'by e-bike': ['骑电动自行车', 'dengan basikal elektrik', 'மின் சைக்கிளில்'], 'by motorcycle': ['骑摩托车', 'dengan motosikal', 'மோட்டார் சைக்கிளில்'],
  'by car': ['开车', 'dengan kereta', 'காரில்'] };
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export function translator(lang) {
  const i = IDX[lang];
  if (i === undefined) return null;
  const D = new Map();
  for (const k of Object.keys(DICT)) D.set(k, DICT[k][i]);
  const P = (zh, ms, ta) => [zh, ms, ta][i];
  const low = (s) => (i === 1 ? s.charAt(0).toLowerCase() + s.slice(1) : s);   // Malay mid-sentence

  // "200 metres", "1.5 kilometres", "2.4 km" (km and m stay as they are on screen)
  const spokenDist = (s) => s.replace(/(\d+(?:\.\d+)?) kilometres/g, (_, n) => P(n + '公里', n + ' kilometer', n + ' கிலோமீட்டர்'))
    .replace(/(\d+) metres/g, (_, n) => P(n + '米', n + ' meter', n + ' மீட்டர்'));
  const onto = (x) => (x ? P('进入' + x, ' ke ' + x, '') : '');

  // Turn-by-turn wording, as built by the app (also used for speech)
  function dir(s) {
    let m;
    if ((m = /^In (.+?), (.+)$/.exec(s))) {
      const rest = sentence(cap(m[2]));
      if (rest === null) return null;
      const d = spokenDist(m[1]);
      return P(d + '后，' + rest, 'Dalam ' + d + ', ' + low(rest), d + ' தொலைவில், ' + rest);
    }
    if ((m = /^(.+), towards (.+)$/.exec(s))) {
      const a = dir(m[1]);
      if (!a) return null;
      return a + P('，往' + m[2].replace(/ and /g, '、') + '方向', ', menuju ' + m[2].replace(/ and /g, ' dan '), ', ' + m[2].replace(/ and /g, ', ') + ' நோக்கி');
    }
    if ((m = /^Use the (left|right) (?:lane|(\d+) lanes) to (.+)$/.exec(s))) {
      const rest = dir(cap(m[3]));
      if (!rest) return null;
      const side = pick(i, SIDE[m[1]]), n = m[2] || '1';
      return P('使用' + side + '侧' + n + '条车道，' + rest, 'Guna ' + n + ' lorong ' + side + ', ' + low(rest), side + ' ' + n + ' பாதை(களை)ப் பயன்படுத்தி, ' + rest);
    }
    if ((m = /^Turn (left|right)(?: onto (.+))?$/.exec(s))) {
      const sd = pick(i, SIDE[m[1]]);
      return P(sd + '转' + onto(m[2]), 'Belok ' + sd + onto(m[2]), (m[2] ? m[2] + '-ல் ' : '') + sd + 'புறம் திரும்பவும்');
    }
    if ((m = /^Keep (left|right)(?: onto (.+))?$/.exec(s))) {
      const sd = pick(i, SIDE[m[1]]);
      return P('靠' + sd + onto(m[2]), 'Ikut ' + sd + onto(m[2]), (m[2] ? m[2] + '-ல் ' : '') + sd + 'புறமாகச் செல்லவும்');
    }
    if ((m = /^Make a sharp (left|right)(?: onto (.+))?$/.exec(s))) {
      const sd = pick(i, SIDE[m[1]]);
      return P('向' + sd + '急转' + onto(m[2]), 'Belok tajam ke ' + sd + onto(m[2]), (m[2] ? m[2] + '-ல் ' : '') + 'கூர்மையாக ' + sd + 'புறம் திரும்பவும்');
    }
    if ((m = /^Make a U-turn(?: onto (.+))?$/.exec(s))) return P('掉头' + onto(m[1]), 'Buat pusingan U' + onto(m[1]), (m[1] ? m[1] + '-ல் ' : '') + 'யு-டர்ன் செய்யவும்');
    if ((m = /^At the roundabout, continue(?: onto (.+))?$/.exec(s))) return P('在环岛继续' + onto(m[1]), 'Di bulatan, terus' + onto(m[1]), 'சுற்றுவட்டத்தில் ' + (m[1] ? m[1] + '-ல் ' : '') + 'தொடரவும்');
    if ((m = /^Continue on (.+?) for (.+)$/.exec(s))) return P('沿' + m[1] + '继续行驶' + spokenDist(m[2]), 'Terus di ' + m[1] + ' sejauh ' + spokenDist(m[2]), m[1] + '-ல் ' + spokenDist(m[2]) + ' தொடரவும்');
    if ((m = /^Continue on (.+)$/.exec(s))) return P('沿' + m[1] + '继续', 'Terus di ' + m[1], m[1] + '-ல் தொடரவும்');
    if ((m = /^Continue(?: onto (.+))?$/.exec(s))) return P('继续' + onto(m[1]), 'Terus' + onto(m[1]), (m[1] ? m[1] + '-ல் ' : '') + 'தொடரவும்');
    if ((m = /^Head off(?: on (.+))?$/.exec(s))) return P(m[1] ? '沿' + m[1] + '出发' : '出发', 'Mula bergerak' + (m[1] ? ' di ' + m[1] : ''), (m[1] ? m[1] + '-ல் ' : '') + 'புறப்படவும்');
    if ((m = /^Head (north|south|east|west|northeast|northwest|southeast|southwest)(?: on (.+))?$/.exec(s))) {
      const c = pick(i, COMPASS[m[1]]);
      return P('向' + c + (m[2] ? '沿' + m[2] : '') + '行驶', 'Bergerak ke ' + c + (m[2] ? ' di ' + m[2] : ''), (m[2] ? m[2] + '-ல் ' : '') + c + ' நோக்கிச் செல்லவும்');
    }
    if ((m = /^Keep (left|right) to stay on (.+)$/.exec(s))) {
      const sd = pick(i, SIDE[m[1]]);
      return P('靠' + sd + '，继续走' + m[2], 'Ikut ' + sd + ' untuk kekal di ' + m[2], m[2] + '-ல் தொடர ' + sd + 'புறமாகச் செல்லவும்');
    }
    if ((m = /^Take the slip road on the (left|right)(?: to (.+))?$/.exec(s))) {
      const sd = pick(i, SIDE[m[1]]);
      return P('走' + sd + '侧匝道' + (m[2] ? '前往' + m[2] : ''), 'Ambil jalan susur di sebelah ' + sd + (m[2] ? ' ke ' + m[2] : ''), (m[2] ? m[2] + '-க்கு ' : '') + sd + 'புறச் சாய்வுப் பாதையில் செல்லவும்');
    }
    if ((m = /^Take (?:exit (\S+)|the exit) on the (left|right)(?: to (.+))?$/.exec(s))) {
      const sd = pick(i, SIDE[m[2]]);
      return P('从' + sd + '侧' + (m[1] ? m[1] + '号' : '') + '出口离开' + (m[3] ? '，前往' + m[3] : ''),
        'Ambil susur keluar ' + (m[1] ? m[1] + ' ' : '') + 'di sebelah ' + sd + (m[3] ? ' ke ' + m[3] : ''),
        (m[3] ? m[3] + '-க்கு ' : '') + sd + 'புற ' + (m[1] ? m[1] + ' ' : '') + 'வெளியேறும் வழியில் செல்லவும்');
    }
    if ((m = /^(Keep|Turn) (left|right) to join (.+)$/.exec(s))) {
      const sd = pick(i, SIDE[m[2]]);
      return P((m[1] === 'Keep' ? '靠' + sd : sd + '转') + '驶入' + m[3], (m[1] === 'Keep' ? 'Ikut ' : 'Belok ') + sd + ' untuk masuk ke ' + m[3],
        m[3] + '-ல் சேர ' + sd + (m[1] === 'Keep' ? 'புறமாகச் செல்லவும்' : 'புறம் திரும்பவும்'));
    }
    if ((m = /^Merge onto (.+)$/.exec(s))) return P('汇入' + m[1], 'Masuk ke ' + m[1], m[1] + '-ல் இணையவும்');
    if ((m = /^Towards (.+)$/.exec(s))) return P('往' + m[1].replace(/ \/ /g, '、') + '方向', 'Menuju ' + m[1], m[1] + ' நோக்கி');
    return null;
  }

  // Everything else that has numbers or names in it
  function patterns(s) {
    let m;
    if ((m = /^(\d+) h (\d+) min$/.exec(s))) return P(m[1] + '小时' + m[2] + '分钟', m[1] + ' jam ' + m[2] + ' min', m[1] + ' மணி ' + m[2] + ' நிமி');
    if ((m = /^(\d+) min$/.exec(s))) return P(m[1] + '分钟', m[1] + ' min', m[1] + ' நிமி');
    if ((m = /^(\d+) min walk$/.exec(s))) return P('步行' + m[1] + '分钟', m[1] + ' min berjalan', m[1] + ' நிமி நடை');
    if ((m = /^Arrive (\d{1,2}:\d{2}(?:\s?[AaPp][Mm])?)$/.exec(s))) return P(m[1] + '到达', 'Tiba ' + m[1], m[1] + ' வருகை');
    if ((m = /^Welcome to (.+)$/.exec(s))) return P('欢迎使用' + m[1], 'Selamat datang ke ' + m[1], m[1] + '-க்கு வரவேற்கிறோம்');
    if ((m = /^([\d.]+ k?m) on roads$/.exec(s))) return P('马路' + m[1], m[1] + ' di jalan raya', 'சாலையில் ' + m[1]);
    if ((m = /^([\d.]+ k?m) on footpaths \(10 km\/h\)$/.exec(s))) return P('人行道' + m[1] + '（时速10公里）', m[1] + ' di laluan pejalan kaki (10 km/j)', 'நடைபாதையில் ' + m[1] + ' (10 கி.மீ/ம)');
    if ((m = /^([\d.]+ k?m) to push$/.exec(s))) return P('推行' + m[1], m[1] + ' perlu ditolak', m[1] + ' தள்ள வேண்டும்');
    if ((m = /^(\d+) crossings?$/.exec(s))) return P(m[1] + '个过路处', m[1] + ' lintasan', m[1] + ' கடக்குமிடங்கள்');
    if ((m = /^(\d+) reported problems?$/.exec(s))) return P(m[1] + '个已报告问题', m[1] + ' masalah dilaporkan', m[1] + ' அறிவிக்கப்பட்ட பிரச்சினைகள்');
    if ((m = /^Flash flood near you$/.exec(s))) return P('附近有突发水灾', 'Banjir kilat berhampiran', 'அருகில் திடீர் வெள்ளம்');
    if ((m = /^Flash flood ([\d.]+) km away$/.exec(s))) return P(m[1] + '公里外有突发水灾', 'Banjir kilat ' + m[1] + ' km dari sini', m[1] + ' கி.மீ தொலைவில் திடீர் வெள்ளம்');
    if ((m = /^(Heavy rain|Showers|Storms|Rain) till (.+)$/.exec(s))) return P(D.get(m[1]) + '，直到' + m[2], D.get(m[1]) + ' hingga ' + m[2], m[2] + ' வரை ' + D.get(m[1]));
    if ((m = /^(Heavy rain|Showers|Storms|Rain) soon$/.exec(s))) return P('即将' + D.get(m[1]), D.get(m[1]) + ' tidak lama lagi', 'விரைவில் ' + D.get(m[1]));
    if ((m = /^(.+) expected around (.+?) (?:until (.+)|in the next 2 hours)\.?$/.exec(s))) {
      const f = D.get(m[1]) || m[1];
      return P(m[2] + (m[3] ? '在' + m[3] + '前' : '未来2小时') + '预计' + f, f + ' dijangka di sekitar ' + m[2] + (m[3] ? ' hingga ' + m[3] : ' dalam 2 jam akan datang'),
        m[2] + ' பகுதியில் ' + (m[3] ? m[3] + ' வரை ' : 'அடுத்த 2 மணி நேரத்தில் ') + f + ' எதிர்பார்க்கப்படுகிறது');
    }
    if ((m = /^High heat stress around (.+?)(?: \((.+?)\))?\. Drink water and rest in the shade\.$/.exec(s))) {
      return P(m[1] + '一带高温' + (m[2] ? '（' + m[2] + '）' : '') + '。请多喝水，在阴凉处休息。', 'Tekanan haba tinggi di sekitar ' + m[1] + (m[2] ? ' (' + m[2] + ')' : '') + '. Minum air dan berehat di tempat teduh.',
        m[1] + ' பகுதியில் அதிக வெப்பம்' + (m[2] ? ' (' + m[2] + ')' : '') + '. தண்ணீர் குடித்து நிழலில் ஓய்வெடுக்கவும்.');
    }
    if ((m = /^Raining (near you|about (\d) km ahead|at your destination)(?:\. Cover: (.+), (.+))?$/.exec(s))) {
      const w = m[1] === 'near you' ? P('你附近', 'berhampiran anda', 'உங்கள் அருகில்') : m[2] ? P('前方约' + m[2] + '公里', 'kira-kira ' + m[2] + ' km di hadapan', 'சுமார் ' + m[2] + ' கி.மீ முன்னால்') : P('你的目的地', 'di destinasi anda', 'உங்கள் இலக்கில்');
      return P(w + '正在下雨' + (m[3] ? '。避雨处：' + m[3] + '，' + m[4] : ''), 'Hujan ' + w + (m[3] ? '. Berteduh: ' + m[3] + ', ' + m[4] : ''),
        w + ' மழை பெய்கிறது' + (m[3] ? '. ஒதுங்குமிடம்: ' + m[3] + ', ' + m[4] : ''));
    }
    if ((m = /^It is raining (near you|about (\d) km ahead|at your destination)$/.exec(s))) {
      const w = m[1] === 'near you' ? P('你附近', 'berhampiran anda', 'உங்கள் அருகில்') : m[2] ? P('前方约' + m[2] + '公里', 'kira-kira ' + m[2] + ' kilometer di hadapan', 'சுமார் ' + m[2] + ' கிலோமீட்டர் முன்னால்') : P('你的目的地', 'di destinasi anda', 'உங்கள் இலக்கில்');
      return P(w + '正在下雨', 'Hujan ' + w, w + ' மழை பெய்கிறது');
    }
    if ((m = /^Nearest cover: (.+), (.+?) away$/.exec(s))) return P('最近的避雨处：' + m[1] + '，' + spokenDist(m[2]) + '外', 'Tempat berteduh terdekat: ' + m[1] + ', ' + spokenDist(m[2]) + ' dari sini', 'அருகிலுள்ள ஒதுங்குமிடம்: ' + m[1] + ', ' + spokenDist(m[2]) + ' தொலைவில்');
    if ((m = /^Flash flood alert(?: at (.+)| near you)?$/.exec(s))) return P((m[1] ? m[1] : '你附近') + '有突发水灾', 'Amaran banjir kilat ' + (m[1] ? 'di ' + m[1] : 'berhampiran anda'), (m[1] ? m[1] + '-ல் ' : 'அருகில் ') + 'திடீர் வெள்ள எச்சரிக்கை');
    if ((m = /^You have arrived(?: at (.+))?$/.exec(s))) return P('你已到达' + (m[1] || ''), 'Anda sudah sampai' + (m[1] ? ' di ' + m[1] : ''), (m[1] ? m[1] + '-ஐ ' : '') + 'வந்தடைந்தீர்கள்');
    if ((m = /^(.+) is (\d.+?) away$/.exec(s))) return P(m[1] + '在' + spokenDist(m[2]) + '外', m[1] + ' ' + spokenDist(m[2]) + ' dari sini', m[1] + ' ' + spokenDist(m[2]) + ' தொலைவில் உள்ளது');
    if ((m = /^(?:The|the) next (.+?) is a footpath$/.exec(s))) return P('接下来' + spokenDist(m[1]) + '是人行道', spokenDist(m[1]) + ' seterusnya ialah laluan pejalan kaki', 'அடுத்த ' + spokenDist(m[1]) + ' நடைபாதை');
    if ((m = /^(?:The|the) next (.+?) is on the road$/.exec(s))) return P('接下来' + spokenDist(m[1]) + '在马路上', spokenDist(m[1]) + ' seterusnya di jalan raya', 'அடுத்த ' + spokenDist(m[1]) + ' சாலையில்');
    if ((m = /^(?:A|a) walkers-only path for (.+)$/.exec(s))) return P('有' + spokenDist(m[1]) + '只限步行的路', 'Laluan pejalan kaki sahaja sejauh ' + spokenDist(m[1]), spokenDist(m[1]) + ' நடப்பவர்களுக்கு மட்டுமான பாதை');
    if ((m = /^Riders reported: (.+)$/.exec(s))) return P('骑士报告：' + (D.get(m[1]) || m[1]), 'Penunggang melaporkan: ' + (D.get(m[1]) || m[1]), 'ஓட்டுநர்கள் அறிவித்தது: ' + (D.get(m[1]) || m[1]));
    if ((m = /^(?:▶ )?Continue to (.+)$/.exec(s))) return (s.startsWith('▶') ? '▶ ' : '') + P('继续前往' + m[1], 'Terus ke ' + m[1], m[1] + '-க்குத் தொடரவும்');
    if ((m = /^Walk to (.+)$/.exec(s))) return P('步行到' + m[1], 'Jalan kaki ke ' + m[1], m[1] + '-க்கு நடந்து செல்லவும்');
    if ((m = /^Park near (.+)$/.exec(s))) return P('在' + m[1] + '附近停车', 'Parkir berhampiran ' + m[1], m[1] + ' அருகில் நிறுத்தவும்');
    if ((m = /^Park here, then walk to (.+)$/.exec(s))) return P('在这里停车，然后步行到' + m[1], 'Parkir di sini, kemudian jalan kaki ke ' + m[1], 'இங்கே நிறுத்தி, ' + m[1] + '-க்கு நடக்கவும்');
    if ((m = /^Reported closed for good by (\d+) riders?$/.exec(s))) return P(m[1] + '位骑士报告已永久关闭', 'Dilaporkan tutup terus oleh ' + m[1] + ' penunggang', m[1] + ' ஓட்டுநர்கள் நிரந்தரமாக மூடியதாக அறிவித்தனர்');
    if ((m = /^Speed limit (\d+)$/.exec(s))) return P('限速' + m[1], 'Had laju ' + m[1], 'வேக வரம்பு ' + m[1]);
    if ((m = /^Showing results for “(.+)”$/.exec(s))) return P('显示“' + m[1] + '”的结果', 'Menunjukkan hasil untuk “' + m[1] + '”', '“' + m[1] + '” முடிவுகள்');
    if ((m = /^Bike parking (.+?) from your destination: (.+)$/.exec(s))) {
      const bits = m[2].replace(/not sheltered/, P('无遮盖', 'tidak berbumbung', 'கூரை இல்லை')).replace(/^sheltered/, P('有遮盖', 'berbumbung', 'கூரையுள்ளது'))
        .replace(/(\d+) lots/, P('$1个车位', '$1 petak', '$1 இடங்கள்'));
      return P('目的地' + m[1] + '外有自行车停车处：' + bits, 'Parkir basikal ' + m[1] + ' dari destinasi: ' + bits, 'இலக்கிலிருந்து ' + m[1] + ' தொலைவில் சைக்கிள் நிறுத்தம்: ' + bits);
    }
    if ((m = /^(.+?) in ([\d.]+ k?m)$/.exec(s)) && D.has(m[1])) return P(D.get(m[1]) + '（' + m[2] + '后）', D.get(m[1]) + ' dalam ' + m[2], m[2] + ' தொலைவில் ' + D.get(m[1]));
    if ((m = /^for the next ([\d.]+ k?m)$/.exec(s))) return P('接下来' + m[1], 'untuk ' + m[1] + ' seterusnya', 'அடுத்த ' + m[1]);
    if ((m = /^(From|To): (.+)$/.exec(s))) {
      const who = D.get(m[2]) || (m[2] === 'search for a place' ? P('搜索地点', 'cari tempat', 'இடத்தைத் தேடவும்') : m[2]);
      return D.get(m[1]) + P('：', ': ', ': ') + who;
    }
    if ((m = /^(?:· )?(.+?) (on foot|by bicycle|by e-bike|by motorcycle|by car)$/.exec(s)) && /\d/.test(m[1])) {
      const t = patterns(m[1]) || m[1], how = MODE_WORDS[m[2]][i];
      return (s.startsWith('·') ? '· ' : '') + P(how + t, t + ' ' + how, how + ' ' + t);
    }
    if ((m = /^Finding a route (on foot|by bicycle|by e-bike|by motorcycle|by car)…$/.exec(s))) {
      const how = MODE_WORDS[m[1]][i];
      return P('正在找' + how + '路线…', 'Mencari laluan ' + how + '…', how + ' வழியைத் தேடுகிறது…');
    }
    if ((m = /^(\d+) free lots$/.exec(s))) return P(m[1] + '个空位', m[1] + ' petak kosong', m[1] + ' காலி இடங்கள்');
    return null;
  }

  // One sentence: plain words, a direction, or a pattern
  function sentence(s) {
    if (D.has(s)) return D.get(s);
    return dir(s) || patterns(s);
  }

  // Text on screen: keeps spaces, emoji and symbols in front, and parts joined by " · "
  function text(raw) {
    if (!raw || !/[A-Za-z]/.test(raw)) return raw;
    const lead = /^\s*/.exec(raw)[0], tail = /\s*$/.exec(raw)[0];
    const s = raw.trim();
    let out = sentence(s);
    if (out === null) {
      const sym = /^([^A-Za-z0-9“"(]+?)\s*([A-Za-z0-9“"(].*)$/su.exec(s);         // "🌧 Showers till 3 pm"
      if (sym) { const t = sentence(sym[2]); if (t !== null) out = sym[1] + ' ' + t; }
    }
    if (out === null && s.includes(' · ')) {
      const parts = s.split(' · ').map((p) => text(p));
      if (parts.join(' · ') !== s) out = parts.join(' · ');
    }
    if (out === null && /^[a-z]/.test(s)) {                                         // "turn left onto X" after "Then"
      const t = dir(cap(s));
      if (t !== null) out = t;
    }
    return out === null ? raw : lead + out + tail;
  }

  // Spoken: sentence by sentence
  function speech(s) {
    const parts = String(s).split(/(?<=\.)\s+/).map((x) => x.replace(/\.$/, '').trim()).filter(Boolean);
    let changed = false;
    const out = parts.map((p) => {
      const t = sentence(p) || sentence(cap(p));
      if (t !== null) { changed = true; return t; }
      return p;
    });
    if (!changed) return null;                       // nothing we know how to say: keep English
    return out.join(P('。', '. ', '. ')) + P('。', '.', '.');
  }

  return { lang, text, speech, voiceTest: [/^(zh|cmn)/i, /^ms/i, /^ta/i][i], voiceLang: ['zh-CN', 'ms-MY', 'ta-IN'][i] };
}

// Translate the page now, and anything the app adds later
export function watch(root, tr) {
  const ATTRS = ['placeholder', 'aria-label', 'title'];
  const skip = (elx) => elx && elx.closest && elx.closest('input, textarea, script, style, .notr');
  function doNode(n) {
    if (n.nodeType === 3) {
      if (skip(n.parentElement)) return;
      const t = n.nodeValue;
      const out = tr.text(t);
      if (out !== t) n.nodeValue = out;
      return;
    }
    if (n.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.nodeName)) return;
    for (const a of ATTRS) {
      const v = n.getAttribute(a);
      if (v) { const o = tr.text(v); if (o !== v) n.setAttribute(a, o); }
    }
    if (skip(n)) return;
    for (const c of n.childNodes) doNode(c);
  }
  doNode(root);
  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'childList') m.addedNodes.forEach(doNode);
      else if (m.type === 'characterData') doNode(m.target);
      else if (m.type === 'attributes') doNode(m.target);
    }
  }).observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
}
