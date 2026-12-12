const DAY_META = {"1": {"date": "1月2日 周六", "drive": "机场→崖州约45分(40km)", "title": "抵达—崖州古城—大小洞天日落", "sun": "约18:10 大小洞天/崖州湾海边日落（午饭顺路逛崖州古城）", "rain": "雨天备选：招商花园里室内逛吃 + 酒店休整", "meals": "午：崖城港门粉 ｜ 晚：招商花园里简餐（落地先买整箱水+水果放车上）"}, "2": {"date": "1月3日 周日", "drive": "崖州→三亚湾约40分(35km)", "title": "南山文化旅游区—椰梦长廊日落", "sun": "约18:10 椰梦长廊最经典海边日落", "rain": "雨天备选：南山圆通宝殿(室内)+素斋，雨大提前赴三亚湾", "meals": "午：南山缘起楼素斋 ｜ 晚：三亚湾/第一市场小吃（园区大，备小点心+热水）"}, "3": {"date": "1月4日 周一", "drive": "单程约20分钟", "title": "天涯海角—天涯镇 / 西岛备选", "sun": "约18:10 天涯镇海边咖啡馆或三亚湾日落（同在5公里海岸线）", "rain": "雨天备选：取消西岛，改逛三亚海旅免税城(室内)", "meals": "午：西岛简餐或三亚湾 ｜ 晚：三亚湾家常菜（上西岛必自带面包/鸡蛋/水果/水）"}, "4": {"date": "1月5日 周二", "drive": "三亚湾→鹿回头→亚龙湾约40分", "title": "大东海—半山半岛帆船港—鹿回头", "sun": "14:30帆船港顺路慢逛，16:30上鹿回头看日落+夜景", "rain": "雨天备选：大东海1号港湾城(室内)，雾大取消鹿回头", "meals": "午：大东海家常菜 ｜ 晚：博后村椰子鸡/糟粕醋（上鹿回头前备点零食和水）"}, "5": {"date": "1月6日 周三", "drive": "亚龙湾→海棠湾约35分(25km)", "title": "亚龙湾(玫瑰谷可选)—海棠湾", "sun": "东海岸看晨光，博后村旁可顺路逛玫瑰谷+亚龙湾海滩", "rain": "雨天备选：三亚国际免税城(超大室内商场，极适合老人)", "meals": "午：亚龙湾百花谷/博后村 ｜ 晚：海棠湾林旺夜市（海边餐少，车上常备水果水）"}, "6": {"date": "1月7日 周四", "drive": "海棠湾→清水湾约50分(35km)", "title": "海棠湾休整—陵水清水湾", "sun": "傍晚清水湾晚霞，次日清晨看日出", "rain": "雨天备选：清水湾雅都荟室内商业街喝茶吃饭", "meals": "午：免税城美食城/林旺 ｜ 晚：陵水英州镇家常菜（在英州补一次水果和水）"}, "7": {"date": "1月8日 周五", "drive": "清水湾至疍家博物馆约8～14公里，留15～30分钟；新村至香水湾约30公里，留35～50分钟", "title": "清水湾—新村港—香水湾入住", "sun": "新村午饭后直接入住香水湾，傍晚就近看海", "rain": "保留室内博物馆，取消渔港和海边步行；午饭后照常前往香水湾酒店休息。", "meals": "午：新村镇陵水酸粉或码头家常菜 ｜ 晚：香水湾酒店附近的家常菜。"}, "8": {"date": "1月9日 周六", "drive": "香水湾度假区经日月湾海门至石梅湾九里约28公里，留35～50分钟，不含停留", "title": "香水湾退房—日月湾可选—石梅湾", "sun": "香水湾看晨光，退房后向北去石梅湾", "rain": "风大或下雨直接去石梅湾，选择凤凰九里书屋或酒店休息，不赶海边。", "meals": "午：石梅湾九里简餐（若上岛则岛上简餐） ｜ 晚：九里商业街家常菜或后安粉。"}, "9": {"date": "1月10日 周日", "drive": "九里至兴隆镇中心约15公里，至植物园约17公里；单程留20～35分钟", "title": "石梅湾—兴隆半日游—回石梅湾", "sun": "植物园 / 巴厘村择一，镇上喝茶后回原酒店", "rain": "兴隆可改喝老爸茶；不想出车就在凤凰九里书屋看海。", "meals": "午：兴隆南洋风味老店 / 归侨老爸茶 ｜ 晚：石梅湾九里商业街。"}, "10": {"date": "1月11日 周一", "drive": "石梅湾→博鳌约1小时15分(85km)", "title": "石梅湾—留客村蔡家宅—琼海博鳌", "sun": "北上顺路逛侨乡第一宅蔡家宅，下午博鳌镇慢逛", "rain": "雨天备选：博鳌镇老爸茶店/海的故事室内看海听雨", "meals": "午：博鳌镇海滨路家常菜 ｜ 晚：博鳌老街琼海杂粮小吃/清补凉"}, "11": {"date": "1月12日 周二", "drive": "博鳌→潭门15分→文昌1小时10分", "title": "南海博物馆(周二)—潭门—文昌", "sun": "核心为室内恒温博物馆，全天候友好", "rain": "极佳雨天行程：南海博物馆全程室内有电梯", "meals": "午：潭门渔港海鲜粥/清蒸鱼 ｜ 晚：文昌市区家常菜（博物馆内禁饮食，水杯放包里）"}, "12": {"date": "1月13日 周三", "drive": "文昌→海口约1小时15分(75km)", "title": "文昌孔庙 & 文南老街—海口日落", "sun": "停一次车步行连逛孔庙+文南老街；18:05云洞/世纪公园日落", "rain": "雨天备选：文南老街骑楼廊檐挡雨，海口酒店周边用餐", "meals": "午：文南老街老爸茶+白切文昌鸡 ｜ 晚：海口市区家常菜（看日落前先垫点水果面包）"}, "13": {"date": "1月14日 周四", "drive": "市区→火山口单程约35分", "title": "火山口(或省博+五公祠)—骑楼 & 钟楼", "sun": "上午火山口或省博+五公祠文化线，下午骑楼+钟楼步行串联", "rain": "雨天备选：取消火山口，改去海南省博物馆(室内免费电梯)", "meals": "午：火山口外围农家菜或回市区 ｜ 晚：骑楼/水巷口辣汤饭（去火山口带水和小零食）"}, "14": {"date": "1月15日 周五", "drive": "无固定车程，可全天不开车", "title": "海口机动日 · 不订票、不赶路", "sun": "住原酒店，休息优先", "rain": "雨大或风大就在酒店休息，不再临时预约室内景点。", "meals": "午：住处附近的老爸茶或简餐 ｜ 晚：酒店周边家常菜。"}, "15": {"date": "1月16日 周六", "drive": "骑楼老街至海口站北侧约24公里，排40～60分钟，高峰或加油另留时间", "title": "海口站还车—乘火车返程", "sun": "按实际票面时间倒推，建议列车发车前至少90分钟抵达还车点", "rain": "雨天提早出门，手信前一晚买好，直接还车进站。", "meals": "早/午：按车次用餐，早班车提前打包。"}};
const POINTS = [{"day": 1, "type": "机场", "name": "三亚凤凰国际机场", "addr": "三亚市天涯区凤凰路", "lat": 18.303648, "lng": 109.41682, "note": "1月2日上午抵达；取车请使用单独的神州租车服务点地址，机场航站楼不是取车车位。", "id": 1, "amap_nav_url": "https://uri.amap.com/navigation?to=109.41682%2C18.303648%2C%E4%B8%89%E4%BA%9A%E5%87%A4%E5%87%B0%E5%9B%BD%E9%99%85%E6%9C%BA%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}, {"id": 106, "day": 1, "type": "取车点", "name": "神州租车（三亚凤凰机场T1/T3服务点）", "addr": "三亚市天涯区凤凰机场贵宾楼对面", "lat": 18.307937, "lng": 109.42662, "note": "1月2日上午取车。神州官网T1、T3服务点当前列出同一地址和坐标，均标注24H；按订单核对所订服务点、到达航站楼及步行或接驳指引，不直接套用旧攻略的海航快捷酒店地址。", "tel": "17898991645", "source_url": "https://service.zuche.com/city/search.do?enName=sanya", "source_label": "神州官网网点查询（2026-12-09）", "amap_nav_url": "https://uri.amap.com/navigation?to=109.42662%2C18.307937%2C%E7%A5%9E%E5%B7%9E%E7%A7%9F%E8%BD%A6%EF%BC%88%E4%B8%89%E4%BA%9A%E5%87%A4%E5%87%B0%E6%9C%BA%E5%9C%BAT1%2FT3%E6%9C%8D%E5%8A%A1%E7%82%B9%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"id": 107, "day": 1, "type": "景点", "name": "崖州古城（文明门/崖城学宫）", "addr": "三亚市崖州区崖城村崖保路(G225)", "lat": 18.370693, "lng": 109.166017, "note": "距吃港门粉的崖城老街仅约1公里顺路零绕路；中国最南端古城与孔庙（崖城学宫，国保单位），免费免预约（周一常闭馆，Day 1周六开放），平缓逛30-45分钟", "amap_nav_url": "https://uri.amap.com/navigation?to=109.166017%2C18.370693%2C%E5%B4%96%E5%B7%9E%E5%8F%A4%E5%9F%8E%EF%BC%88%E6%96%87%E6%98%8E%E9%97%A8/%E5%B4%96%E5%9F%8E%E5%AD%A6%E5%AE%AB%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 1, "type": "景点", "name": "大小洞天旅游区（傍晚看日落）", "addr": "三亚市崖州区崖城", "lat": 18.305968, "lng": 109.155969, "note": "15:00入园乘观光车避开烈日，18:10左右可在海边或崖州湾看日落", "id": 2, "amap_nav_url": "https://uri.amap.com/navigation?to=109.155969%2C18.305968%2C%E5%A4%A7%E5%B0%8F%E6%B4%9E%E5%A4%A9%E6%97%85%E6%B8%B8%E5%8C%BA%EF%BC%88%E5%82%8D%E6%99%9A%E7%9C%8B%E6%97%A5%E8%90%BD%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 1, "type": "美食小吃", "name": "崖城老街小吃（港门粉/虾饼/清补凉）", "addr": "三亚市崖州区崖城水南大道/老街一带", "lat": 18.376642, "lng": 109.157625, "note": "午饭或晚饭推荐：崖州港门粉（海鲜清汤米粉，鲜甜不辣，很适合老人）、虾饼、清补凉", "id": 3, "amap_nav_url": "https://uri.amap.com/navigation?to=109.157625%2C18.376642%2C%E5%B4%96%E5%9F%8E%E8%80%81%E8%A1%97%E5%B0%8F%E5%90%83%EF%BC%88%E6%B8%AF%E9%97%A8%E7%B2%89%2F%E8%99%BE%E9%A5%BC%2F%E6%B8%85%E8%A1%A5%E5%87%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 1, "type": "超市补给", "name": "【主力补给1】崖州招商花园里商超", "addr": "三亚市崖州区创意路招商花园里", "lat": 18.3348, "lng": 109.1652, "note": "地下车库极大好停车！建议落地第一站买整箱矿泉水(24瓶)、常温纯牛奶、面包、水果和纸巾放后备箱", "id": 4, "amap_nav_url": "https://uri.amap.com/navigation?to=109.1652%2C18.3348%2C%E3%80%90%E4%B8%BB%E5%8A%9B%E8%A1%A5%E7%BB%991%E3%80%91%E5%B4%96%E5%B7%9E%E6%8B%9B%E5%95%86%E8%8A%B1%E5%9B%AD%E9%87%8C%E5%95%86%E8%B6%85&mode=car&coordinate=gaode&callnative=1"}, {"day": 1, "type": "雨天室内", "name": "崖州招商花园里（雨天室内备选）", "addr": "三亚市崖州区创意路与科技城片区", "lat": 18.3345, "lng": 109.1647, "note": "下雨天不进大小洞天时的室内备选：吃午晚饭、逛超市、带老人避雨歇脚", "id": 5, "amap_nav_url": "https://uri.amap.com/navigation?to=109.1647%2C18.3345%2C%E5%B4%96%E5%B7%9E%E6%8B%9B%E5%95%86%E8%8A%B1%E5%9B%AD%E9%87%8C%EF%BC%88%E9%9B%A8%E5%A4%A9%E5%AE%A4%E5%86%85%E5%A4%87%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 1, "type": "200-300档酒店", "name": "三亚圣森设计民宿(南山寺崖州湾科技城店)", "addr": "三亚市崖州区青椰广场7栋26楼", "lat": 18.352281, "lng": 109.172625, "price": "¥190/晚起", "rating": "4.9分(161条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=115832136&checkIn=2027-01-02&checkOut=2027-01-03", "note": "【1/2-1/3 住1晚 · 停车政策待与酒店确认】高层电梯，配厨房/洗衣机/冰箱，支持免费取消，距大小洞天与南山均约10-15分钟", "id": 6, "amap_nav_url": "https://uri.amap.com/navigation?to=109.172625%2C18.352281%2C%E4%B8%89%E4%BA%9A%E5%9C%A3%E6%A3%AE%E8%AE%BE%E8%AE%A1%E6%B0%91%E5%AE%BF%28%E5%8D%97%E5%B1%B1%E5%AF%BA%E5%B4%96%E5%B7%9E%E6%B9%BE%E7%A7%91%E6%8A%80%E5%9F%8E%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 1, "type": "200-300档酒店", "name": "印御廷·三川苑(三亚南山北站店)", "addr": "三亚市崖州区郎坟村郎坟小组21号", "lat": 18.310313, "lng": 109.219412, "price": "¥201/晚起", "rating": "4.9分(121条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=133241254&checkIn=2027-01-02&checkOut=2027-01-03", "note": "【1/2-1/3 住1晚 · 停车政策待与酒店确认】离南山景区仅约5分钟车程，口碑好；订前建议确认一楼房型或电梯", "id": 7, "amap_nav_url": "https://uri.amap.com/navigation?to=109.219412%2C18.310313%2C%E5%8D%B0%E5%BE%A1%E5%BB%B7%C2%B7%E4%B8%89%E5%B7%9D%E8%8B%91%28%E4%B8%89%E4%BA%9A%E5%8D%97%E5%B1%B1%E5%8C%97%E7%AB%99%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 1, "type": "200-300档酒店", "name": "三亚云崖海阁设计艺术酒店(南山寺崖州湾海滩店)", "addr": "三亚市崖州区新道街海湾一号璞海小区4号楼1306", "lat": 18.332618, "lng": 109.152025, "price": "¥298/晚起", "rating": "4.7分(257条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=127600071&checkIn=2027-01-02&checkOut=2027-01-03", "note": "【1/2-1/3 住1晚 · 停车政策待与酒店确认】高层电梯1房1厅海景套房，近崖州湾海滩与大小洞天", "id": 8, "amap_nav_url": "https://uri.amap.com/navigation?to=109.152025%2C18.332618%2C%E4%B8%89%E4%BA%9A%E4%BA%91%E5%B4%96%E6%B5%B7%E9%98%81%E8%AE%BE%E8%AE%A1%E8%89%BA%E6%9C%AF%E9%85%92%E5%BA%97%28%E5%8D%97%E5%B1%B1%E5%AF%BA%E5%B4%96%E5%B7%9E%E6%B9%BE%E6%B5%B7%E6%BB%A9%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 1, "type": "300-500档酒店", "name": "三亚佳圣海景酒店(崖州湾科技城南山寺店)", "addr": "三亚市崖州区三亚璞海小区4号楼12A06", "lat": 18.332111, "lng": 109.151705, "price": "¥311/晚起", "rating": "4.9分(260条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=120175891&checkIn=2027-01-02&checkOut=2027-01-03", "note": "【1/2-1/3 住1晚 · 停车政策待与酒店确认】4.9超高分，高层电梯一房一厅海景房，空间宽敞适合老人", "id": 9, "amap_nav_url": "https://uri.amap.com/navigation?to=109.151705%2C18.332111%2C%E4%B8%89%E4%BA%9A%E4%BD%B3%E5%9C%A3%E6%B5%B7%E6%99%AF%E9%85%92%E5%BA%97%28%E5%B4%96%E5%B7%9E%E6%B9%BE%E7%A7%91%E6%8A%80%E5%9F%8E%E5%8D%97%E5%B1%B1%E5%AF%BA%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 1, "type": "300-500档酒店", "name": "南山寺沐隐·清欢渡雨林景观民宿", "addr": "三亚市崖州区南山村南山二组86号", "lat": 18.316265, "lng": 109.183921, "price": "¥359/晚起", "rating": "4.8分(494条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=129681049&checkIn=2027-01-02&checkOut=2027-01-03", "note": "【1/2-1/3 住1晚 · 停车政策待与酒店确认 · 含早】494条点评4.8分，安静雨林庭院，免费取消", "id": 10, "amap_nav_url": "https://uri.amap.com/navigation?to=109.183921%2C18.316265%2C%E5%8D%97%E5%B1%B1%E5%AF%BA%E6%B2%90%E9%9A%90%C2%B7%E6%B8%85%E6%AC%A2%E6%B8%A1%E9%9B%A8%E6%9E%97%E6%99%AF%E8%A7%82%E6%B0%91%E5%AE%BF&mode=car&coordinate=gaode&callnative=1"}, {"day": 1, "type": "300-500档酒店", "name": "三亚招商馨乐庭崖州湾公寓酒店", "addr": "三亚市崖州区创意路9号", "lat": 18.334613, "lng": 109.164684, "price": "¥418/晚起", "rating": "4.8分(1,388条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=120745448&checkIn=2027-01-02&checkOut=2027-01-03", "note": "【1/2-1/3 住1晚 · 停车政策待与酒店确认】品牌服务式公寓，1,388条点评4.8分，配双床房/电梯/洗烘一体机，带老人极省心", "id": 11, "amap_nav_url": "https://uri.amap.com/navigation?to=109.164684%2C18.334613%2C%E4%B8%89%E4%BA%9A%E6%8B%9B%E5%95%86%E9%A6%A8%E4%B9%90%E5%BA%AD%E5%B4%96%E5%B7%9E%E6%B9%BE%E5%85%AC%E5%AF%93%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"}, {"day": 1, "type": "300-500档酒店", "name": "三亚栖楠山·疗愈山居(南山寺崖州湾科技城店)", "addr": "三亚市崖州区南山村二小组槟椰林农庄南约70米", "lat": 18.318901, "lng": 109.18274, "price": "¥457/晚起", "rating": "4.9分(959条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=124700655&checkIn=2027-01-02&checkOut=2027-01-03", "note": "【1/2-1/3 住1晚 · 停车政策待与酒店确认 · 含早】全国甲级民宿·海南省金宿，959条点评4.9分", "id": 12, "amap_nav_url": "https://uri.amap.com/navigation?to=109.18274%2C18.318901%2C%E4%B8%89%E4%BA%9A%E6%A0%96%E6%A5%A0%E5%B1%B1%C2%B7%E7%96%97%E6%84%88%E5%B1%B1%E5%B1%85%28%E5%8D%97%E5%B1%B1%E5%AF%BA%E5%B4%96%E5%B7%9E%E6%B9%BE%E7%A7%91%E6%8A%80%E5%9F%8E%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 2, "type": "景点", "name": "南山文化旅游区", "addr": "三亚市崖州区南山村", "lat": 18.298438, "lng": 109.210668, "note": "8:30入园，务必买观光车票；65岁以上免首道门票；15:30出园直接开赴三亚湾看日落", "id": 13, "amap_nav_url": "https://uri.amap.com/navigation?to=109.210668%2C18.298438%2C%E5%8D%97%E5%B1%B1%E6%96%87%E5%8C%96%E6%97%85%E6%B8%B8%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"}, {"day": 2, "type": "景点", "name": "椰梦长廊（经典海边日落）", "addr": "三亚市天涯区三亚湾路", "lat": 18.26767, "lng": 109.485379, "note": "17:40-18:20看海南最经典日落，步道平缓有长椅，老人散步极舒服", "id": 14, "amap_nav_url": "https://uri.amap.com/navigation?to=109.485379%2C18.26767%2C%E6%A4%B0%E6%A2%A6%E9%95%BF%E5%BB%8A%EF%BC%88+%E7%BB%8F%E5%85%B8%E6%B5%B7%E8%BE%B9%E6%97%A5%E8%90%BD%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 2, "type": "美食小吃", "name": "南山缘起楼素斋", "addr": "南山文化旅游区内", "lat": 18.2975, "lng": 109.2098, "note": "午饭直接在景区内吃素斋自助或素面，清淡易消化、免去往返奔波，下雨天也可在此避雨", "id": 15, "amap_nav_url": "https://uri.amap.com/navigation?to=109.2098%2C18.2975%2C%E5%8D%97%E5%B1%B1%E7%BC%98%E8%B5%B7%E6%A5%BC%E7%B4%A0%E6%96%8B&mode=car&coordinate=gaode&callnative=1"}, {"day": 2, "type": "美食小吃", "name": "三亚第一市场/群众街小吃片区", "addr": "三亚市天涯区新建街与群众街一带", "lat": 18.2485, "lng": 109.507, "note": "晚餐或小吃推荐：抱罗粉、椰奶清补凉、海南粉、水果炒冰、椰子鸡火锅（清淡不油腻）", "id": 16, "amap_nav_url": "https://uri.amap.com/navigation?to=109.507%2C18.2485%2C%E4%B8%89%E4%BA%9A%E7%AC%AC%E4%B8%80%E5%B8%82%E5%9C%BA%2F%E7%BE%A4%E4%BC%97%E8%A1%97%E5%B0%8F%E5%90%83%E7%89%87%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"}, {"day": 2, "type": "超市补给", "name": "三亚旺豪超市（胜利广场店）", "addr": "三亚市天涯区胜利路与建港路交叉口", "lat": 18.2439, "lng": 109.5062, "note": "三亚本地口碑极好的大型超市，特产/水果/干粮齐全，适合采购次日上西岛的干粮和饮用水", "id": 17, "amap_nav_url": "https://uri.amap.com/navigation?to=109.5062%2C18.2439%2C%E4%B8%89%E4%BA%9A%E6%97%BA%E8%B1%AA%E8%B6%85%E5%B8%82%EF%BC%88%E8%83%9C%E5%88%A9%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 2, "type": "200-300档酒店", "name": "克拉尔酒店·海岸精选(三亚湾店)", "addr": "三亚市天涯区铁路东巷16号", "lat": 18.25482, "lng": 109.500819, "price": "¥155/晚起", "rating": "4.8分(339条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=2705938&checkIn=2027-01-03&checkOut=2027-01-05", "note": "【1/3-1/5 连住2晚 · 停车政策待与酒店确认】距三亚湾步行440米，评分4.8性价比高，去第一市场和椰梦长廊都近", "id": 18, "amap_nav_url": "https://uri.amap.com/navigation?to=109.500819%2C18.25482%2C%E5%85%8B%E6%8B%89%E5%B0%94%E9%85%92%E5%BA%97%C2%B7%E6%B5%B7%E5%B2%B8%E7%B2%BE%E9%80%89%28%E4%B8%89%E4%BA%9A%E6%B9%BE%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 2, "type": "200-300档酒店", "name": "三亚Blue Holiday海景公寓(三亚湾椰梦长廊店)", "addr": "三亚市天涯区三亚湾路155号美丽新海岸小区9-3-509", "lat": 18.28713, "lng": 109.459275, "price": "¥221/晚起", "rating": "4.8分(72条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=5439207&checkIn=2027-01-03&checkOut=2027-01-05", "note": "【1/3-1/5 连住2晚 · 停车政策待与酒店确认】成熟电梯小区，距三亚湾步行580米，去肖旗港码头（西岛）很顺路", "id": 19, "amap_nav_url": "https://uri.amap.com/navigation?to=109.459275%2C18.28713%2C%E4%B8%89%E4%BA%9ABlue+Holiday%E6%B5%B7%E6%99%AF%E5%85%AC%E5%AF%93%28%E4%B8%89%E4%BA%9A%E6%B9%BE%E6%A4%B0%E6%A2%A6%E9%95%BF%E5%BB%8A%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 2, "type": "200-300档酒店", "name": "Yunhaan·云汉酒店(三亚凤凰国际机场店)", "addr": "三亚市天涯区回辉社区四村四路44号二楼", "lat": 18.304224, "lng": 109.447445, "price": "¥249/晚起", "rating": "4.7分(109条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=136060679&checkIn=2027-01-03&checkOut=2027-01-05", "note": "【1/3-1/5 连住2晚 · 停车政策待与酒店确认】靠近三亚湾西段，去西岛码头和天涯镇方便", "id": 20, "amap_nav_url": "https://uri.amap.com/navigation?to=109.447445%2C18.304224%2CYunhaan%C2%B7%E4%BA%91%E6%B1%89%E9%85%92%E5%BA%97%28%E4%B8%89%E4%BA%9A%E5%87%A4%E5%87%B0%E5%9B%BD%E9%99%85%E6%9C%BA%E5%9C%BA%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 2, "type": "300-500档酒店", "name": "三亚胜意海景酒店", "addr": "三亚市天涯区三亚湾路35号", "lat": 18.256216, "lng": 109.497792, "price": "¥347/晚起", "rating": "4.5分(6,394条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=344904&checkIn=2027-01-03&checkOut=2027-01-05", "note": "【1/3-1/5 连住2晚 · 停车政策待与酒店确认】6,394条点评老牌海景酒店，步行180米即到三亚湾海滩与海月广场", "id": 21, "amap_nav_url": "https://uri.amap.com/navigation?to=109.497792%2C18.256216%2C%E4%B8%89%E4%BA%9A%E8%83%9C%E6%84%8F%E6%B5%B7%E6%99%AF%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"}, {"day": 2, "type": "300-500档酒店", "name": "三亚海立方度假酒店", "addr": "三亚市天涯区三亚湾路193号", "lat": 18.289873, "lng": 109.431049, "price": "¥368/晚起", "rating": "4.6分(6,536条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=690765&checkIn=2027-01-03&checkOut=2027-01-05", "note": "【1/3-1/5 连住2晚 · 停车政策待与酒店确认】6,536条点评，步行150米到三亚湾海滩，离西岛码头也很近", "id": 22, "amap_nav_url": "https://uri.amap.com/navigation?to=109.431049%2C18.289873%2C%E4%B8%89%E4%BA%9A%E6%B5%B7%E7%AB%8B%E6%96%B9%E5%BA%A6%E5%81%87%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"}, {"day": 2, "type": "300-500档酒店", "name": "三亚金凤凰海景酒店", "addr": "三亚市天涯区三亚湾路63号", "lat": 18.260623, "lng": 109.494455, "price": "¥478/晚起", "rating": "4.6分(9,202条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=443551&checkIn=2027-01-03&checkOut=2027-01-05", "note": "【1/3-1/5 连住2晚 · 停车政策待与酒店确认】9,202条点评，三亚湾椰梦长廊一线日落海景，早餐时间长很适合老人", "id": 23, "amap_nav_url": "https://uri.amap.com/navigation?to=109.494455%2C18.260623%2C%E4%B8%89%E4%BA%9A%E9%87%91%E5%87%A4%E5%87%B0%E6%B5%B7%E6%99%AF%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"}, {"day": 3, "type": "备选", "name": "肖旗港码头（西岛游客中心）", "addr": "三亚市天涯区天涯镇马岭社区", "lat": 18.29168, "lng": 109.368977, "note": "西岛备选日：导航到码头而非海岛；天气平稳、老人不晕船再上岛，下岛后若体力足可顺路5分钟去天涯镇看日落", "id": 24, "amap_nav_url": "https://uri.amap.com/navigation?to=109.368977%2C18.29168%2C%E8%82%96%E6%97%97%E6%B8%AF%E7%A0%81%E5%A4%B4%EF%BC%88%E8%A5%BF%E5%B2%9B%E6%B8%B8%E5%AE%A2%E4%B8%AD%E5%BF%83%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"id": 108, "day": 3, "type": "景点", "name": "天涯海角游览区（0元票需预约）", "addr": "三亚市天涯区天涯镇马岭山脚下", "lat": 18.294, "lng": 109.3502, "note": "三亚标志性5A滨海景区，与天涯镇仅距5分钟车程；门票免费但需在“天涯海角游览区”公众号领0元实名票（70岁以上刷身份证直入），乘观光车平缓打卡天涯石/海角石", "amap_nav_url": "https://uri.amap.com/navigation?to=109.3502%2C18.294%2C%E5%A4%A9%E6%B6%AF%E6%B5%B7%E8%A7%92%E6%B8%B8%E8%A7%88%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"}, {"day": 3, "type": "景点", "name": "天涯镇（蓝白海边小镇·日落）", "addr": "三亚市天涯区马岭社区天涯镇（地图标记为马岭街94号停车场）", "lat": 18.304167, "lng": 109.338537, "note": "距天涯海角仅5分钟车程：蓝白海边小巷喝茶慢逛看18:10日落，与西岛/天涯海角同在5公里滨海线上", "id": 25, "amap_nav_url": "https://uri.amap.com/search?keyword=%E5%A4%A9%E6%B6%AF%E9%95%87%20%E9%A9%AC%E5%B2%AD%E8%A1%97&city=%E4%B8%89%E4%BA%9A&callnative=1"}, {"day": 3, "type": "雨天室内", "name": "三亚海旅免税城（雨天室内备选）", "addr": "三亚市吉阳区迎宾路303号", "lat": 18.289958, "lng": 109.529055, "note": "下雨或大风停航时的室内备选：空调电梯齐全，好停车、有餐饮和休息区", "id": 26, "amap_nav_url": "https://uri.amap.com/search?keyword=%E4%B8%89%E4%BA%9A%E6%B5%B7%E6%97%85%E5%85%8D%E7%A8%8E%E5%9F%8E&city=%E4%B8%89%E4%BA%9A&callnative=1"}, {"day": 4, "type": "景点", "name": "大东海旅游区", "addr": "三亚市吉阳区大东海", "lat": 18.216916, "lng": 109.521678, "note": "上午睡懒觉后到大东海吃午饭或在海边树荫下坐一会儿", "id": 27, "amap_nav_url": "https://uri.amap.com/navigation?to=109.521678%2C18.216916%2C%E5%A4%A7%E4%B8%9C%E6%B5%B7%E6%97%85%E6%B8%B8%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"}, {"id": 109, "day": 4, "type": "景点", "name": "三亚半山半岛帆船港", "addr": "三亚市吉阳区鹿回头路16号", "lat": 18.212406, "lng": 109.485532, "note": "距鹿回头景区仅约5分钟车程！免费平地欧式游艇码头与海边栈道，14:30-16:00顺路慢逛歇脚，16:30直接上鹿回头看日落夜景", "amap_nav_url": "https://uri.amap.com/navigation?to=109.485532%2C18.212406%2C%E4%B8%89%E4%BA%9A%E5%8D%8A%E5%B1%B1%E5%8D%8A%E5%B2%9B%E5%B8%86%E8%88%B9%E6%B8%AF&mode=car&coordinate=gaode&callnative=1"}, {"day": 4, "type": "景点", "name": "鹿回头风景区（山顶日落+夜景）", "addr": "三亚市吉阳区南边海路", "lat": 18.225499, "lng": 109.502527, "note": "16:30乘观光车上山，一次看三亚湾日落和亮灯夜景，不走全程山路；下山后30分钟抵亚龙湾", "id": 28, "amap_nav_url": "https://uri.amap.com/navigation?to=109.502527%2C18.225499%2C%E9%B9%BF%E5%9B%9E%E5%A4%B4%E9%A3%8E%E6%99%AF%E5%8C%BA%EF%BC%88+%E5%B1%B1%E9%A1%B6%E6%97%A5%E8%90%BD%2B%E5%A4%9C%E6%99%AF%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 4, "type": "美食小吃", "name": "博后村夜市与家常菜一条街", "addr": "三亚市吉阳区博后村主街", "lat": 18.234571, "lng": 109.606331, "note": "晚餐推荐：椰子鸡、糟粕醋火锅（微酸开胃）、现炒家常菜、海南清补凉，人均40-60元", "id": 29, "amap_nav_url": "https://uri.amap.com/navigation?to=109.606331%2C18.234571%2C%E5%8D%9A%E5%90%8E%E6%9D%91%E5%A4%9C%E5%B8%82%E4%B8%8E%E5%AE%B6%E5%B8%B8%E8%8F%9C%E4%B8%80%E6%9D%A1%E8%A1%97&mode=car&coordinate=gaode&callnative=1"}, {"day": 4, "type": "雨天室内", "name": "大东海1号港湾城/大菠萝（雨天室内）", "addr": "三亚市吉阳区榆亚大道136号", "lat": 18.222652, "lng": 109.529103, "note": "大东海地标室内商场，下雨时吃饭喝茶避雨", "id": 30, "amap_nav_url": "https://uri.amap.com/search?keyword=1%E5%8F%B7%E6%B8%AF%E6%B9%BE%E5%9F%8E&city=%E4%B8%89%E4%BA%9A&callnative=1"}, {"day": 4, "type": "200-300档酒店", "name": "茶朵度假酒店(三亚亚龙湾店)", "addr": "三亚市吉阳区博后村红光2组137号", "lat": 18.233785, "lng": 109.612203, "price": "¥206/晚起", "rating": "4.8分(81条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=134405895&checkIn=2027-01-05&checkOut=2027-01-06", "note": "【1/5-1/6 住1晚 · 停车政策待与酒店确认】位于博后村，距亚龙湾驾车仅约5-8分钟，评分4.8", "id": 31, "amap_nav_url": "https://uri.amap.com/navigation?to=109.612203%2C18.233785%2C%E8%8C%B6%E6%9C%B5%E5%BA%A6%E5%81%87%E9%85%92%E5%BA%97%28%E4%B8%89%E4%BA%9A%E4%BA%9A%E9%BE%99%E6%B9%BE%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 4, "type": "200-300档酒店", "name": "月隐宿精品民宿(三亚亚龙湾店)", "addr": "三亚市吉阳区上新一小组78号", "lat": 18.280431, "lng": 109.592007, "price": "¥128/晚起", "rating": "4.7分(166条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=104454182&checkIn=2027-01-05&checkOut=2027-01-06", "note": "【1/5-1/6 住1晚 · 停车政策待与酒店确认】近亚龙湾站，价格实惠，自驾进亚龙湾约10-15分钟", "id": 32, "amap_nav_url": "https://uri.amap.com/navigation?to=109.592007%2C18.280431%2C%E6%9C%88%E9%9A%90%E5%AE%BF%E7%B2%BE%E5%93%81%E6%B0%91%E5%AE%BF%28%E4%B8%89%E4%BA%9A%E4%BA%9A%E9%BE%99%E6%B9%BE%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 4, "type": "300-500档酒店", "name": "三亚亚龙湾生命泉泳池度假公寓", "addr": "三亚市吉阳区龙溪路11号龙溪悦墅", "lat": 18.233214, "lng": 109.623711, "price": "¥343/晚起", "rating": "4.7分(218条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=119719572&checkIn=2027-01-05&checkOut=2027-01-06", "note": "【1/5-1/6 住1晚 · 停车政策待与酒店确认】4.7高分，紧邻亚龙湾核心区，小区安静", "id": 33, "amap_nav_url": "https://uri.amap.com/navigation?to=109.623711%2C18.233214%2C%E4%B8%89%E4%BA%9A%E4%BA%9A%E9%BE%99%E6%B9%BE%E7%94%9F%E5%91%BD%E6%B3%89%E6%B3%B3%E6%B1%A0%E5%BA%A6%E5%81%87%E5%85%AC%E5%AF%93&mode=car&coordinate=gaode&callnative=1"}, {"day": 4, "type": "300-500档酒店", "name": "三亚亚龙湾美光度假酒店", "addr": "三亚市吉阳区亚龙湾国家旅游度假区内", "lat": 18.229791, "lng": 109.63096, "price": "¥398/晚起", "rating": "4.5分(419条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=691654&checkIn=2027-01-05&checkOut=2027-01-06", "note": "【1/5-1/6 住1晚 · 停车政策待与酒店确认】就在亚龙湾度假区内，步行1.3公里可达海滩", "id": 34, "amap_nav_url": "https://uri.amap.com/navigation?to=109.63096%2C18.229791%2C%E4%B8%89%E4%BA%9A%E4%BA%9A%E9%BE%99%E6%B9%BE%E7%BE%8E%E5%85%89%E5%BA%A6%E5%81%87%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"}, {"day": 4, "type": "300-500档酒店", "name": "三亚亚龙湾·艾琳达ALINDA摩洛哥亲海酒店", "addr": "三亚市吉阳区亚龙湾龙塘路1号", "lat": 18.237977, "lng": 109.642903, "price": "¥434/晚起", "rating": "4.6分(1,627条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=71566075&checkIn=2027-01-05&checkOut=2027-01-06", "note": "【1/5-1/6 住1晚 · 停车政策待与酒店确认】1,627条点评，亚龙湾内高性价比亲海度假酒店", "id": 35, "amap_nav_url": "https://uri.amap.com/navigation?to=109.642903%2C18.237977%2C%E4%B8%89%E4%BA%9A%E4%BA%9A%E9%BE%99%E6%B9%BE%C2%B7%E8%89%BE%E7%90%B3%E8%BE%BEALINDA%E6%91%A9%E6%B4%9B%E5%93%A5%E4%BA%B2%E6%B5%B7%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"}, {"id": 110, "day": 5, "type": "备选", "name": "亚龙湾国际玫瑰谷（顺路可选）", "addr": "三亚市吉阳区亚龙湾博后村博后北路9号", "lat": 18.240413, "lng": 109.614742, "note": "紧邻博后村住宿区、距亚龙湾海滩仅5-8分钟；1月正值冬季玫瑰盛花期，平地花海配电瓶车，无需预约，长辈赏花拍照省力", "amap_nav_url": "https://uri.amap.com/navigation?to=109.614742%2C18.240413%2C%E4%BA%9A%E9%BE%99%E6%B9%BE%E5%9B%BD%E9%99%85%E7%8E%AB%E7%91%B0%E8%B0%B7&mode=car&coordinate=gaode&callnative=1"}, {"day": 5, "type": "景点", "name": "亚龙湾海滩", "addr": "三亚市吉阳区亚龙湾", "lat": 18.222528, "lng": 109.628129, "note": "上午海边散步停留1-2小时，沙质细腻平坦", "id": 36, "amap_nav_url": "https://uri.amap.com/navigation?to=109.628129%2C18.222528%2C%E4%BA%9A%E9%BE%99%E6%B9%BE%E6%B5%B7%E6%BB%A9&mode=car&coordinate=gaode&callnative=1"}, {"day": 5, "type": "备选", "name": "太阳湾公路", "addr": "三亚市吉阳区太阳湾路", "lat": 18.212234, "lng": 109.613065, "note": "体力允许再顺路看海，停车以现场管理为准", "id": 37, "amap_nav_url": "https://uri.amap.com/navigation?to=109.613065%2C18.212234%2C%E5%A4%AA%E9%98%B3%E6%B9%BE%E5%85%AC%E8%B7%AF&mode=car&coordinate=gaode&callnative=1"}, {"day": 5, "type": "备选", "name": "后海村外围", "addr": "三亚市海棠区滕海社区", "lat": 18.27298, "lng": 109.729751, "note": "下午短暂停留，不建议住村里", "id": 38, "amap_nav_url": "https://uri.amap.com/navigation?to=109.729751%2C18.27298%2C%E5%90%8E%E6%B5%B7%E6%9D%91%E5%A4%96%E5%9B%B4&mode=car&coordinate=gaode&callnative=1"}, {"day": 5, "type": "美食小吃", "name": "林旺夜市 & 林旺美食街", "addr": "三亚市海棠区林旺大道", "lat": 18.3084, "lng": 109.703, "note": "海棠湾平价吃饭首选：粉汤、炒粉、清补凉、家常热炒、热带水果", "id": 39, "amap_nav_url": "https://uri.amap.com/navigation?to=109.703%2C18.3084%2C%E6%9E%97%E6%97%BA%E5%A4%9C%E5%B8%82+%26+%E6%9E%97%E6%97%BA%E7%BE%8E%E9%A3%9F%E8%A1%97&mode=car&coordinate=gaode&callnative=1"}, {"day": 5, "type": "超市补给", "name": "海棠湾林旺农贸市场 & 周边超市", "addr": "三亚市海棠区林旺大道", "lat": 18.3095, "lng": 109.7038, "note": "海棠湾平价补给水果、零食和饮用水，价格比海边酒店便宜很多", "id": 40, "amap_nav_url": "https://uri.amap.com/navigation?to=109.7038%2C18.3095%2C%E6%B5%B7%E6%A3%A0%E6%B9%BE%E6%9E%97%E6%97%BA%E5%86%9C%E8%B4%B8%E5%B8%82%E5%9C%BA+%26+%E5%91%A8%E8%BE%B9%E8%B6%85%E5%B8%82&mode=car&coordinate=gaode&callnative=1"}, {"day": 5, "type": "雨天室内", "name": "三亚国际免税城（雨天室内首选）", "addr": "三亚市海棠区海棠北路118号", "lat": 18.3936, "lng": 109.7475, "note": "海棠湾极佳雨天备选：超大室内商业综合体、空调电梯、餐饮齐全，老人逛起来不累", "id": 41, "amap_nav_url": "https://uri.amap.com/navigation?to=109.7475%2C18.3936%2C%E4%B8%89%E4%BA%9A%E5%9B%BD%E9%99%85%E5%85%8D%E7%A8%8E%E5%9F%8E%EF%BC%88%E9%9B%A8%E5%A4%A9%E5%AE%A4%E5%86%85%E9%A6%96%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 5, "type": "200-300档酒店", "name": "三亚棠花源民宿(海棠湾三亚免税店)", "addr": "三亚市海棠区龙海风情小镇M2-18", "lat": 18.379846, "lng": 109.734446, "price": "¥163/晚起", "rating": "4.9分(94条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=29575090&checkIn=2027-01-06&checkOut=2027-01-07", "note": "【1/6-1/7 住1晚 · 停车政策待与酒店确认】4.9高分，龙海风情小镇周边安静好停车，去海棠湾和免税城近", "id": 42, "amap_nav_url": "https://uri.amap.com/navigation?to=109.734446%2C18.379846%2C%E4%B8%89%E4%BA%9A%E6%A3%A0%E8%8A%B1%E6%BA%90%E6%B0%91%E5%AE%BF%28%E6%B5%B7%E6%A3%A0%E6%B9%BE%E4%B8%89%E4%BA%9A%E5%85%8D%E7%A8%8E%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 5, "type": "200-300档酒店", "name": "佳和酒店(海棠湾免税城店)", "addr": "三亚市海棠区新居民路84号", "lat": 18.380469, "lng": 109.731126, "price": "¥217/晚起", "rating": "4.6分(370条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=102630376&checkIn=2027-01-06&checkOut=2027-01-07", "note": "【1/6-1/7 住1晚 · 停车政策待与酒店确认】正规酒店点评多(370条)，吃住配套方便", "id": 43, "amap_nav_url": "https://uri.amap.com/navigation?to=109.731126%2C18.380469%2C%E4%BD%B3%E5%92%8C%E9%85%92%E5%BA%97%28%E6%B5%B7%E6%A3%A0%E6%B9%BE%E5%85%8D%E7%A8%8E%E5%9F%8E%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 5, "type": "300-500档酒店", "name": "海棠湾养生谷度假公寓", "addr": "三亚市海棠区恒大养生谷商业街2栋103", "lat": 18.304302, "lng": 109.714625, "price": "¥314/晚起", "rating": "4.8分(358条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=69459782&checkIn=2027-01-06&checkOut=2027-01-07", "note": "【1/6-1/7 住1晚 · 停车政策待与酒店确认】林旺南路旁电梯小区，4.8高分，紧邻海棠湾和林旺夜市", "id": 44, "amap_nav_url": "https://uri.amap.com/navigation?to=109.714625%2C18.304302%2C%E6%B5%B7%E6%A3%A0%E6%B9%BE%E5%85%BB%E7%94%9F%E8%B0%B7%E5%BA%A6%E5%81%87%E5%85%AC%E5%AF%93&mode=car&coordinate=gaode&callnative=1"}, {"day": 5, "type": "300-500档酒店", "name": "三亚海棠湾长悦度假酒店", "addr": "三亚市海棠区林旺南路16号", "lat": 18.305466, "lng": 109.716743, "price": "¥368/晚起", "rating": "4.5分(1,950条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=122846438&checkIn=2027-01-06&checkOut=2027-01-07", "note": "【1/6-1/7 住1晚 · 停车政策待与酒店确认】1,950条点评正规度假酒店，林旺南路位置极好", "id": 45, "amap_nav_url": "https://uri.amap.com/navigation?to=109.716743%2C18.305466%2C%E4%B8%89%E4%BA%9A%E6%B5%B7%E6%A3%A0%E6%B9%BE%E9%95%BF%E6%82%A6%E5%BA%A6%E5%81%87%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"}, {"day": 5, "type": "300-500档酒店", "name": "三亚海棠湾漫云精品海景度假公寓", "addr": "三亚市海棠区海棠北路2号三亚财经国际论坛中心主楼33A08", "lat": 18.318695, "lng": 109.731477, "price": "¥468/晚起", "rating": "4.8分(3,087条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=112354678&checkIn=2027-01-06&checkOut=2027-01-07", "note": "【1/6-1/7 住1晚 · 停车政策待与酒店确认】3,087条点评4.8超高分！海棠北路一线高层海景公寓", "id": 46, "amap_nav_url": "https://uri.amap.com/navigation?to=109.731477%2C18.318695%2C%E4%B8%89%E4%BA%9A%E6%B5%B7%E6%A3%A0%E6%B9%BE%E6%BC%AB%E4%BA%91%E7%B2%BE%E5%93%81%E6%B5%B7%E6%99%AF%E5%BA%A6%E5%81%87%E5%85%AC%E5%AF%93&mode=car&coordinate=gaode&callnative=1"}, {"day": 6, "type": "景点", "name": "陵水清水湾 & 自由灯塔", "addr": "陵水黎族自治县英州镇清水湾", "lat": 18.390129, "lng": 109.881973, "note": "沙滩平缓适合老人散步，傍晚看晚霞、次日清晨看日出；灯塔外围视现场管理参观", "id": 47, "amap_nav_url": "https://uri.amap.com/navigation?to=109.881973%2C18.390129%2C%E9%99%B5%E6%B0%B4%E6%B8%85%E6%B0%B4%E6%B9%BE+%26+%E8%87%AA%E7%94%B1%E7%81%AF%E5%A1%94&mode=car&coordinate=gaode&callnative=1"}, {"day": 6, "type": "美食小吃", "name": "英州农贸市场周边小吃", "addr": "陵水黎族自治县英州镇英海大道", "lat": 18.4228, "lng": 109.8588, "note": "推荐：陵水酸粉、椰子饭、本地白切鸭/家常菜，以及农贸市场现买新鲜热带水果", "id": 48, "amap_nav_url": "https://uri.amap.com/navigation?to=109.8588%2C18.4228%2C%E8%8B%B1%E5%B7%9E%E5%86%9C%E8%B4%B8%E5%B8%82%E5%9C%BA%E5%91%A8%E8%BE%B9%E5%B0%8F%E5%90%83&mode=car&coordinate=gaode&callnative=1"}, {"day": 6, "type": "超市补给", "name": "【主力补给2】陵水英州农贸市场 & 雅都荟商超", "addr": "陵水黎族自治县英州镇英海大道/清水湾大道", "lat": 18.4232, "lng": 109.8595, "note": "中段主力补给：镇区好停车，热带水果新鲜便宜，补充饮用水、牛奶和香水湾路上零食", "id": 49, "amap_nav_url": "https://uri.amap.com/navigation?to=109.8595%2C18.4232%2C%E3%80%90%E4%B8%BB%E5%8A%9B%E8%A1%A5%E7%BB%992%E3%80%91%E9%99%B5%E6%B0%B4%E8%8B%B1%E5%B7%9E%E5%86%9C%E8%B4%B8%E5%B8%82%E5%9C%BA+%26+%E9%9B%85%E9%83%BD%E8%8D%9F%E5%95%86%E8%B6%85&mode=car&coordinate=gaode&callnative=1"}, {"day": 6, "type": "200-300档酒店", "name": "品至酒店(陵水清水湾店)", "addr": "陵水黎族自治县英州镇英赤中路英州村108号", "lat": 18.415925, "lng": 109.852937, "price": "¥171/晚起", "rating": "4.8分(550条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=124700879&checkIn=2027-01-07&checkOut=2027-01-08", "note": "【1/7-1/8 住1晚 · 停车政策待与酒店确认】550条点评4.8高分，英州镇生活区，吃饭买水果方便", "id": 50, "amap_nav_url": "https://uri.amap.com/navigation?to=109.852937%2C18.415925%2C%E5%93%81%E8%87%B3%E9%85%92%E5%BA%97%28%E9%99%B5%E6%B0%B4%E6%B8%85%E6%B0%B4%E6%B9%BE%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 6, "type": "200-300档酒店", "name": "云栖邸酒店(陵水清水湾店)", "addr": "陵水黎族自治县英州镇英海大道278号", "lat": 18.430201, "lng": 109.856946, "price": "¥208/晚起", "rating": "4.8分(44条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=135997917&checkIn=2027-01-07&checkOut=2027-01-08", "note": "【1/7-1/8 住1晚 · 停车政策待与酒店确认】较新酒店4.8分，近英州农贸市场，开车去清水湾约8分钟", "id": 51, "amap_nav_url": "https://uri.amap.com/navigation?to=109.856946%2C18.430201%2C%E4%BA%91%E6%A0%96%E9%82%B8%E9%85%92%E5%BA%97%28%E9%99%B5%E6%B0%B4%E6%B8%85%E6%B0%B4%E6%B9%BE%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 6, "type": "200-300档酒店", "name": "城市便捷酒店(陵水英州清水湾店)", "addr": "陵水黎族自治县英州镇英海大道59号", "lat": 18.423198, "lng": 109.858772, "price": "¥258/晚起", "rating": "4.5分(434条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=124199038&checkIn=2027-01-07&checkOut=2027-01-08", "note": "【1/7-1/8 住1晚 · 停车政策待与酒店确认】连锁酒店标准稳定（有电梯、24小时前台），带老人住更省心", "id": 52, "amap_nav_url": "https://uri.amap.com/navigation?to=109.858772%2C18.423198%2C%E5%9F%8E%E5%B8%82%E4%BE%BF%E6%8D%B7%E9%85%92%E5%BA%97%28%E9%99%B5%E6%B0%B4%E8%8B%B1%E5%B7%9E%E6%B8%85%E6%B0%B4%E6%B9%BE%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 6, "type": "300-500档酒店", "name": "陵水半夏SEAVIEW RESORT海景酒店(清水湾店)", "addr": "陵水黎族自治县新村清水湾四路海境新天N5栋", "lat": 18.416359, "lng": 109.918999, "price": "¥319/晚起", "rating": "4.7分(737条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=123433570&checkIn=2027-01-07&checkOut=2027-01-08", "note": "【1/7-1/8 住1晚 · 停车政策待与酒店确认】737条点评4.7分，紧邻雅居乐清水湾沙滩，电梯海景房", "id": 53, "amap_nav_url": "https://uri.amap.com/navigation?to=109.918999%2C18.416359%2C%E9%99%B5%E6%B0%B4%E5%8D%8A%E5%A4%8FSEAVIEW+RESORT%E6%B5%B7%E6%99%AF%E9%85%92%E5%BA%97%28%E6%B8%85%E6%B0%B4%E6%B9%BE%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 6, "type": "300-500档酒店", "name": "陵水清水湾岭海酒店(东榕雅都荟环球美食店)", "addr": "陵水黎族自治县清水湾大道雅都荟商业街7栋", "lat": 18.416428, "lng": 109.91562, "price": "¥436/晚起", "rating": "4.8分(980条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=129926205&checkIn=2027-01-07&checkOut=2027-01-08", "note": "【1/7-1/8 住1晚 · 停车政策待与酒店确认】980条点评4.8高分，楼下就是雅都荟商业街美食区，下雨天吃饭也方便", "id": 54, "amap_nav_url": "https://uri.amap.com/navigation?to=109.91562%2C18.416428%2C%E9%99%B5%E6%B0%B4%E6%B8%85%E6%B0%B4%E6%B9%BE%E5%B2%AD%E6%B5%B7%E9%85%92%E5%BA%97%28%E4%B8%9C%E6%A6%95%E9%9B%85%E9%83%BD%E8%8D%9F%E7%8E%AF%E7%90%83%E7%BE%8E%E9%A3%9F%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"id": 111, "day": 7, "type": "景点", "name": "海南疍家博物馆（免费全室内）", "addr": "陵水黎族自治县新村镇疏港大道", "lat": 18.417224, "lng": 109.979375, "note": "紧邻新村港！全国首座疍家主题综合博物馆，全室内恒温好走，雨天亦极佳；免费但需在“海南疍家博物馆”公众号实名预约（周一闭馆，Day 7周五开放）", "amap_nav_url": "https://uri.amap.com/navigation?to=109.979375%2C18.417224%2C%E6%B5%B7%E5%8D%97%E7%96%8D%E5%AE%B6%E5%8D%9A%E7%89%A9%E9%A6%86&mode=car&coordinate=gaode&callnative=1"}, {"day": 7, "type": "景点", "name": "陵水新村港/新村镇", "addr": "陵水黎族自治县新村镇疏港大道", "lat": 18.416376, "lng": 109.979899, "note": "距海南疍家博物馆仅几百米，参观完博物馆顺路看渔排港湾、吃陵水酸粉，不赶南湾猴岛", "id": 55, "amap_nav_url": "https://uri.amap.com/navigation?to=109.979899%2C18.416376%2C%E9%99%B5%E6%B0%B4%E6%96%B0%E6%9D%91%E6%B8%AF%2F%E6%96%B0%E6%9D%91%E9%95%87&mode=car&coordinate=gaode&callnative=1"}, {"day": 7, "type": "美食小吃", "name": "新村镇陵水酸粉 & 码头海鲜家常菜", "addr": "陵水黎族自治县新村镇解放路/码头一带", "lat": 18.4185, "lng": 109.9785, "note": "必吃正宗陵水酸粉（可嘱咐老板少辣/免辣），午饭可在码头边选明码标价小馆吃白灼虾、清蒸鱼", "id": 56, "amap_nav_url": "https://uri.amap.com/navigation?to=109.9785%2C18.4185%2C%E6%96%B0%E6%9D%91%E9%95%87%E9%99%B5%E6%B0%B4%E9%85%B8%E7%B2%89+%26+%E7%A0%81%E5%A4%B4%E6%B5%B7%E9%B2%9C%E5%AE%B6%E5%B8%B8%E8%8F%9C&mode=car&coordinate=gaode&callnative=1"}, {"id": 121, "day": 7, "type": "景点", "name": "香水湾旅游度假区（1/8 住宿片区）", "addr": "陵水黎族自治县光坡镇香水湾B区N-20号", "lat": 18.535436, "lng": 110.111783, "note": "这里是度假区参考点，不是酒店或沙滩停车入口。入住请导航到所订酒店，问前台最近的开放海滩入口；下午或次晨步行看海即可。", "amap_nav_url": "https://www.amap.com/place/B0IKVRI25R"}, {"day": 7, "type": "200-300档酒店", "name": "Moment·拾光小院（陵水香水湾店）", "addr": "陵水黎族自治县坡尾村香水湾大道万游生活超市东南50米", "lat": 18.558464, "lng": 110.139295, "price": "¥177/晚起", "rating": "4.8分", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=115058820&checkIn=2027-01-08&checkOut=2027-01-09", "note": "【1/8-1/9 住1晚 · 停车政策待与酒店确认】靠近坡尾村生活超市，订前确认电梯或一楼房。", "id": 57, "amap_nav_url": "https://uri.amap.com/navigation?to=110.139295%2C18.558464%2CMoment%C2%B7%E6%8B%BE%E5%85%89%E5%B0%8F%E9%99%A2%EF%BC%88%E9%99%B5%E6%B0%B4%E9%A6%99%E6%B0%B4%E6%B9%BE%E5%BA%97%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 7, "type": "300-500档酒店", "name": "陵水之洲海景酒店（环岛旅游公路香水湾店）", "addr": "陵水黎族自治县光坡镇最美公路富力湾S区1楼", "lat": 18.506952, "lng": 110.099284, "price": "¥369/晚起", "rating": "4.7分", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=135313533&checkIn=2027-01-08&checkOut=2027-01-09", "note": "【1/8-1/9 住1晚 · 停车政策待与酒店确认】近水口大桥，订前确认到海边的步行路线。", "id": 59, "amap_nav_url": "https://uri.amap.com/navigation?to=110.099284%2C18.506952%2C%E9%99%B5%E6%B0%B4%E4%B9%8B%E6%B4%B2%E6%B5%B7%E6%99%AF%E9%85%92%E5%BA%97%EF%BC%88%E7%8E%AF%E5%B2%9B%E6%97%85%E6%B8%B8%E5%85%AC%E8%B7%AF%E9%A6%99%E6%B0%B4%E6%B9%BE%E5%BA%97%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 8, "type": "备选", "name": "分界洲岛游客中心", "addr": "陵水黎族自治县东线高速牛岭出口，分界洲岛陆地码头1号停车场", "lat": 18.587472, "lng": 110.179626, "note": "从香水湾退房后，若此前未上岛、当天开航且长辈适合乘船，可用分界洲岛替换日月湾；下岛直接去石梅湾。", "id": 61, "amap_nav_url": "https://uri.amap.com/navigation?to=110.179626%2C18.587472%2C%E5%88%86%E7%95%8C%E6%B4%B2%E5%B2%9B%E6%99%AF%E5%8C%BA1%E5%8F%B7%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}, {"id": 112, "day": 8, "type": "景点", "name": "日月湾椰林海滨公路（顺路观景）", "addr": "万宁市礼纪镇日月湾海门游览区", "lat": 18.626002, "lng": 110.215086, "note": "香水湾去石梅湾途中可绕到海门看椰林海浪，正规停车后短停15～20分钟；不必下车，累了直接去酒店。", "amap_nav_url": "https://uri.amap.com/navigation?to=110.215086%2C18.626002%2C%E6%97%A5%E6%9C%88%E6%B9%BE%E6%B5%B7%E9%97%A8%E6%B8%B8%E8%A7%88%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"}, {"day": 8, "type": "景点", "name": "石梅湾海滩（清晨看日出）", "addr": "万宁市礼纪镇石梅湾", "lat": 18.670349, "lng": 110.266305, "note": "石梅湾连住两晚，下午可从住处散步看海；清晨有精神再看日出。", "id": 70, "amap_nav_url": "https://uri.amap.com/navigation?to=110.266305%2C18.670349%2C%E7%9F%B3%E6%A2%85%E6%B9%BE%E6%B5%B7%E6%BB%A9%EF%BC%88%E6%B8%85%E6%99%A8%E7%9C%8B%E6%97%A5%E5%87%BA%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 8, "type": "美食小吃", "name": "石梅湾九里商业街（海南家常菜/后安粉）", "addr": "万宁市礼纪镇华润石梅湾九里商业街", "lat": 18.6736, "lng": 110.2898, "note": "周边停车方便，有后安粉（万宁特色，胡椒猪骨汤米粉，暖胃不辣）、清补凉及家常炒菜", "id": 71, "amap_nav_url": "https://uri.amap.com/navigation?to=110.2898%2C18.6736%2C%E7%9F%B3%E6%A2%85%E6%B9%BE%E4%B9%9D%E9%87%8C%E5%95%86%E4%B8%9A%E8%A1%97%EF%BC%88%E6%B5%B7%E5%8D%97%E5%AE%B6%E5%B8%B8%E8%8F%9C%2F%E5%90%8E%E5%AE%89%E7%B2%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 8, "type": "雨天室内", "name": "石梅湾凤凰九里书屋（雨天室内备选）", "addr": "万宁市礼纪镇石梅湾海边", "lat": 18.6712, "lng": 110.2818, "note": "海南最美海边书屋，下雨天带老人在室内喝茶看书听海浪非常惬意", "id": 72, "amap_nav_url": "https://uri.amap.com/navigation?to=110.2818%2C18.6712%2C%E7%9F%B3%E6%A2%85%E6%B9%BE%E5%87%A4%E5%87%B0%E4%B9%9D%E9%87%8C%E4%B9%A6%E5%B1%8B%EF%BC%88%E9%9B%A8%E5%A4%A9%E5%AE%A4%E5%86%85%E5%A4%87%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 8, "type": "200-300档酒店", "name": "半山度海景美宿(万宁石梅湾店)", "addr": "万宁市礼纪镇石梅湾九里三期1号楼2单元901号", "lat": 18.669008, "lng": 110.289867, "price": "¥249/晚起", "rating": "4.7分(1,371条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=114953818&checkIn=2027-01-09&checkOut=2027-01-11", "note": "【1/9-1/11 连住2晚 · 停车政策待与酒店确认】1,371条点评4.7分，华润九里成熟电梯社区，距石梅湾驾车不到1公里", "id": 73, "amap_nav_url": "https://uri.amap.com/navigation?to=110.289867%2C18.669008%2C%E5%8D%8A%E5%B1%B1%E5%BA%A6%E6%B5%B7%E6%99%AF%E7%BE%8E%E5%AE%BF%28%E4%B8%87%E5%AE%81%E7%9F%B3%E6%A2%85%E6%B9%BE%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 8, "type": "200-300档酒店", "name": "与海时光民宿(万宁石梅湾店)", "addr": "万宁市礼纪镇石梅村委会乌石村231号", "lat": 18.665897, "lng": 110.264714, "price": "¥162/晚起", "rating": "4.8分(140条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=124322349&checkIn=2027-01-09&checkOut=2027-01-11", "note": "【1/9-1/11 连住2晚 · 停车政策待与酒店确认】4.8高分，安静实惠，开车到石梅湾海边约5分钟", "id": 74, "amap_nav_url": "https://uri.amap.com/navigation?to=110.264714%2C18.665897%2C%E4%B8%8E%E6%B5%B7%E6%97%B6%E5%85%89%E6%B0%91%E5%AE%BF%28%E4%B8%87%E5%AE%81%E7%9F%B3%E6%A2%85%E6%B9%BE%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 8, "type": "300-500档酒店", "name": "九里臻选海景度假美宿(万宁石梅湾店)", "addr": "万宁市礼纪镇海田路8号石梅湾九里6期", "lat": 18.667637, "lng": 110.267215, "price": "¥314/晚起", "rating": "4.5分(220条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=132983478&checkIn=2027-01-09&checkOut=2027-01-11", "note": "【1/9-1/11 连住2晚 · 停车政策待与酒店确认】华润九里电梯社区海景美宿，紧邻石梅湾", "id": 75, "amap_nav_url": "https://uri.amap.com/navigation?to=110.267215%2C18.667637%2C%E4%B9%9D%E9%87%8C%E8%87%BB%E9%80%89%E6%B5%B7%E6%99%AF%E5%BA%A6%E5%81%87%E7%BE%8E%E5%AE%BF%28%E4%B8%87%E5%AE%81%E7%9F%B3%E6%A2%85%E6%B9%BE%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 8, "type": "300-500档酒店", "name": "XISU喜宿・屿海之约民宿(万宁石梅湾环岛旅游公路店)", "addr": "万宁市礼纪镇乌石村四队0358号", "lat": 18.667064, "lng": 110.264473, "price": "¥428/晚起", "rating": "4.8分(672条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=125363489&checkIn=2027-01-09&checkOut=2027-01-11", "note": "【1/9-1/11 连住2晚 · 停车政策待与酒店确认】672条点评4.8高分，设计感强、评价极稳", "id": 76, "amap_nav_url": "https://uri.amap.com/navigation?to=110.264473%2C18.667064%2CXISU%E5%96%9C%E5%AE%BF%E3%83%BB%E5%B1%BF%E6%B5%B7%E4%B9%8B%E7%BA%A6%E6%B0%91%E5%AE%BF%28%E4%B8%87%E5%AE%81%E7%9F%B3%E6%A2%85%E6%B9%BE%E7%8E%AF%E5%B2%9B%E6%97%85%E6%B8%B8%E5%85%AC%E8%B7%AF%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 8, "type": "300-500档酒店", "name": "White Space留白|见野度假民宿(万宁石梅湾店)", "addr": "万宁市礼纪镇石梅村委会乌石村六队42号", "lat": 18.660536, "lng": 110.258145, "price": "¥428/晚起", "rating": "4.8分(200条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=135423493&checkIn=2027-01-09&checkOut=2027-01-11", "note": "【1/9-1/11 连住2晚 · 停车政策待与酒店确认】4.8高分精品度假民宿，靠近石梅湾环岛公路", "id": 77, "amap_nav_url": "https://uri.amap.com/navigation?to=110.258145%2C18.660536%2CWhite+Space%E7%95%99%E7%99%BD%7C%E8%A7%81%E9%87%8E%E5%BA%A6%E5%81%87%E6%B0%91%E5%AE%BF%28%E4%B8%87%E5%AE%81%E7%9F%B3%E6%A2%85%E6%B9%BE%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 9, "type": "景点", "name": "兴隆热带植物园", "addr": "万宁市兴隆华侨旅游经济区", "lat": 18.733095, "lng": 110.196438, "note": "从石梅湾凤凰九里书屋到植物园停车场单程约17公里，按20～35分钟安排，停车另算。可乘观光车；与巴厘村择一为主。", "id": 69, "amap_nav_url": "https://uri.amap.com/navigation?to=110.196438%2C18.733095%2C%E5%85%B4%E9%9A%86%E7%83%AD%E5%B8%A6%E6%A4%8D%E7%89%A9%E5%9B%AD&mode=car&coordinate=gaode&callnative=1"}, {"id": 113, "day": 9, "type": "备选", "name": "兴隆巴厘村（归侨南洋风情）", "addr": "万宁市兴隆华侨农场工业大道合口旅游区1号", "lat": 18.728437, "lng": 110.205908, "note": "距兴隆镇老爸茶和热带植物园仅约5分钟；印尼巴厘与归侨文化主题园，平缓紧凑无需电瓶车，步行1-1.5小时，现场或OTA购票免预约", "amap_nav_url": "https://uri.amap.com/navigation?to=110.205908%2C18.728437%2C%E4%B8%87%E5%AE%81%E5%B7%B4%E5%8E%98%E6%9D%91&mode=car&coordinate=gaode&callnative=1"}, {"day": 9, "type": "美食小吃", "name": "兴隆南洋风味（老店）", "addr": "万宁市兴隆生中路32号", "lat": 18.74837, "lng": 110.20598, "note": "从石梅湾凤凰九里书屋到兴隆镇中心（南洋风味老店一带）单程约15公里。游兴隆当天在镇上吃午饭，下午回石梅湾。", "id": 62, "amap_nav_url": "https://uri.amap.com/navigation?to=110.20598%2C18.74837%2C%E5%85%B4%E9%9A%86%E5%8D%97%E6%B4%8B%E9%A3%8E%E5%91%B3%EF%BC%88%E8%80%81%E5%BA%97%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 9, "type": "美食小吃", "name": "兴隆归侨老爸茶餐厅（雨天绝佳去处）", "addr": "万宁市兴隆工业大道（归侨酒店楼下）", "lat": 18.74595, "lng": 110.21358, "note": "从凤凰九里书屋驾车约14公里；放在植物园或巴厘村之后，午饭或喝茶后回石梅湾，不必另跑一趟。", "id": 63, "amap_nav_url": "https://uri.amap.com/navigation?to=110.21358%2C18.74595%2C%E5%85%B4%E9%9A%86%E5%BD%92%E4%BE%A8%E8%80%81%E7%88%B8%E8%8C%B6%E9%A4%90%E5%8E%85%EF%BC%88%E9%9B%A8%E5%A4%A9%E7%BB%9D%E4%BD%B3%E5%8E%BB%E5%A4%84%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 9, "type": "超市补给", "name": "万宁兴隆镇中心超市/农贸市场", "addr": "万宁市兴隆镇兴生中路一带", "lat": 18.749, "lng": 110.2075, "note": "可补给日常饮水、牛奶，顺便买当地正宗兴隆咖啡粉和胡椒粉", "id": 64, "amap_nav_url": "https://uri.amap.com/navigation?to=110.2075%2C18.749%2C%E4%B8%87%E5%AE%81%E5%85%B4%E9%9A%86%E9%95%87%E4%B8%AD%E5%BF%83%E8%B6%85%E5%B8%82%2F%E5%86%9C%E8%B4%B8%E5%B8%82%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}, {"id": 114, "day": 10, "type": "备选", "name": "万宁桥海牧场（顺路田园可选）", "addr": "万宁市礼纪镇桥海村", "lat": 18.676012, "lng": 110.329179, "note": "退房北上博鳌时可与神州半岛灯塔择一短停。田园草甸雨后泥泞，直接跳过。", "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%A1%A5%E6%B5%B7%E7%89%A7%E5%9C%BA&city=%E4%B8%87%E5%AE%81&callnative=1"}, {"id": 115, "day": 10, "type": "备选", "name": "神州半岛灯塔（顺路备选）", "addr": "万宁市东澳镇神州半岛旅游度假区", "lat": 18.67372, "lng": 110.350942, "note": "地图标记和驾车导航指向度假区停车场，不是塔下。到场还要接驳或步行，老人可在海滩远观；与桥海牧场择一即可。", "amap_nav_url": "https://uri.amap.com/navigation?to=110.350942%2C18.67372%2C%E7%A5%9E%E5%B7%9E%E5%8D%8A%E5%B2%9B%E6%97%85%E6%B8%B8%E5%BA%A6%E5%81%87%E5%8C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}, {"id": 116, "day": 10, "type": "景点", "name": "蔡家宅（留客村·海南侨乡第一宅）", "addr": "琼海市博鳌镇留客村8号", "lat": 19.132118, "lng": 110.535082, "note": "石梅湾去博鳌顺路拐入，距博鳌镇约15分钟；1934年南洋华侨合院大宅（国保单位），清幽平缓逛45分钟，免预约，门票以村口当日公示为准", "amap_nav_url": "https://uri.amap.com/search?keyword=%E8%94%A1%E5%AE%B6%E5%AE%85&city=%E7%90%BC%E6%B5%B7&callnative=1"}, {"day": 10, "type": "景点", "name": "琼海博鳌镇（含论坛会址外围）", "addr": "琼海市博鳌镇", "lat": 19.162072, "lng": 110.585814, "note": "下午游博鳌镇、论坛会址外围或海边；玉带滩需乘船不作固定安排", "id": 78, "amap_nav_url": "https://uri.amap.com/navigation?to=110.585814%2C19.162072%2C%E7%90%BC%E6%B5%B7%E5%8D%9A%E9%B3%8C%E9%95%87%EF%BC%88%E5%90%AB%E8%AE%BA%E5%9D%9B%E4%BC%9A%E5%9D%80%E5%A4%96%E5%9B%B4%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 10, "type": "美食小吃", "name": "博鳌老街/海滨路小吃（琼海杂粮/清补凉）", "addr": "琼海市博鳌镇海滨路一带", "lat": 19.1639, "lng": 110.59, "note": "琼海是海南杂粮小吃之乡：推荐鸡屎藤粑仔、芒果肠粉、草寮咖啡/老爸茶、椰奶清补凉", "id": 79, "amap_nav_url": "https://uri.amap.com/navigation?to=110.59%2C19.1639%2C%E5%8D%9A%E9%B3%8C%E8%80%81%E8%A1%97%2F%E6%B5%B7%E6%BB%A8%E8%B7%AF%E5%B0%8F%E5%90%83%EF%BC%88%E7%90%BC%E6%B5%B7%E6%9D%82%E7%B2%AE%2F%E6%B8%85%E8%A1%A5%E5%87%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 10, "type": "200-300档酒店", "name": "海岛故事海景度假公寓", "addr": "琼海市博鳌镇玉带路博鳌玉带湾C栋805室", "lat": 19.164265, "lng": 110.589986, "price": "¥176/晚起", "rating": "4.7分(391条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=120453304&checkIn=2027-01-11&checkOut=2027-01-12", "note": "【1/11-1/12 住1晚 · 停车政策待与酒店确认】391条点评4.7分，电梯海景公寓，靠近海的故事和博鳌镇中心", "id": 80, "amap_nav_url": "https://uri.amap.com/navigation?to=110.589986%2C19.164265%2C%E6%B5%B7%E5%B2%9B%E6%95%85%E4%BA%8B%E6%B5%B7%E6%99%AF%E5%BA%A6%E5%81%87%E5%85%AC%E5%AF%93&mode=car&coordinate=gaode&callnative=1"}, {"day": 10, "type": "300-500档酒店", "name": "博鳌红石滩海景度假酒店", "addr": "琼海市博鳌镇环岛旅游公路琼海支线博鳌海天盛宴", "lat": 19.200639, "lng": 110.611401, "price": "¥305/晚起", "rating": "4.7分(480条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=130922193&checkIn=2027-01-11&checkOut=2027-01-12", "note": "【1/11-1/12 住1晚 · 停车政策待与酒店确认】480条点评4.7分，就在红石滩海边，次日去南海博物馆仅约5分钟车程", "id": 81, "amap_nav_url": "https://uri.amap.com/navigation?to=110.611401%2C19.200639%2C%E5%8D%9A%E9%B3%8C%E7%BA%A2%E7%9F%B3%E6%BB%A9%E6%B5%B7%E6%99%AF%E5%BA%A6%E5%81%87%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"}, {"day": 10, "type": "300-500档酒店", "name": "琼海博鳌道纪海景大酒店", "addr": "琼海市博鳌镇滨海大道", "lat": 19.183688, "lng": 110.595428, "price": "¥338/晚起", "rating": "4.6分(2,248条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=1738730&checkIn=2027-01-11&checkOut=2027-01-12", "note": "【1/11-1/12 住1晚 · 停车政策待与酒店确认】2,248条点评老牌海景大酒店，设施规范、电梯停车省心", "id": 82, "amap_nav_url": "https://uri.amap.com/navigation?to=110.595428%2C19.183688%2C%E7%90%BC%E6%B5%B7%E5%8D%9A%E9%B3%8C%E9%81%93%E7%BA%AA%E6%B5%B7%E6%99%AF%E5%A4%A7%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"}, {"day": 10, "type": "300-500档酒店", "name": "琼海博鳌伽澜海景酒店", "addr": "琼海市博鳌镇鳌庄路1号", "lat": 19.171013, "lng": 110.59176, "price": "¥343/晚起", "rating": "4.7分(475条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=80601370&checkIn=2027-01-11&checkOut=2027-01-12", "note": "【1/11-1/12 住1晚 · 停车政策待与酒店确认】475条点评4.7分海景酒店，近海的故事一条街", "id": 83, "amap_nav_url": "https://uri.amap.com/navigation?to=110.59176%2C19.171013%2C%E7%90%BC%E6%B5%B7%E5%8D%9A%E9%B3%8C%E4%BC%BD%E6%BE%9C%E6%B5%B7%E6%99%AF%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"}, {"day": 11, "type": "景点", "name": "中国（海南）南海博物馆（全室内恒温）", "addr": "琼海市潭门镇博物馆路1号", "lat": 19.227697, "lng": 110.606434, "note": "1月12日周二参观，通常避开周一闭馆；提前确认馆方开放时间和预约，室内有电梯。", "id": 84, "amap_nav_url": "https://uri.amap.com/navigation?to=110.606434%2C19.227697%2C%E4%B8%AD%E5%9B%BD%EF%BC%88%E6%B5%B7%E5%8D%97%EF%BC%89%E5%8D%97%E6%B5%B7%E5%8D%9A%E7%89%A9%E9%A6%86%EF%BC%88%E5%85%A8%E5%AE%A4%E5%86%85%E6%81%92%E6%B8%A9%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 11, "type": "美食小吃", "name": "潭门镇渔港海鲜家常菜", "addr": "琼海市潭门镇富港街/中心渔港一带", "lat": 19.24169, "lng": 110.61694, "note": "逛完南海博物馆开车5分钟即达，推荐海鲜粥、清蒸石斑/白灼虾，明码标价适合午餐", "id": 85, "amap_nav_url": "https://uri.amap.com/navigation?to=110.61694%2C19.24169%2C%E6%BD%AD%E9%97%A8%E9%95%87%E6%B8%94%E6%B8%AF%E6%B5%B7%E9%B2%9C%E5%AE%B6%E5%B8%B8%E8%8F%9C&mode=car&coordinate=gaode&callnative=1"}, {"day": 11, "type": "超市补给", "name": "文昌旺佳旺超市（文城镇）", "addr": "文昌市文城镇文建路一带", "lat": 19.6115, "lng": 110.7565, "note": "海南本土大型连锁超市，好停车、明码标价，适合后半程补给", "id": 86, "amap_nav_url": "https://uri.amap.com/navigation?to=110.7565%2C19.6115%2C%E6%96%87%E6%98%8C%E6%97%BA%E4%BD%B3%E6%97%BA%E8%B6%85%E5%B8%82%EF%BC%88%E6%96%87%E5%9F%8E%E9%95%87%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 11, "type": "200-300档酒店", "name": "文府海岸国际酒店", "addr": "文昌市文城镇文府路73号", "lat": 19.540475, "lng": 110.800294, "price": "¥262/晚起", "rating": "4.7分(540条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=133538578&checkIn=2027-01-12&checkOut=2027-01-13", "note": "【1/12-1/13 住1晚 · 停车政策待与酒店确认】540条点评4.7分，正规酒店设施完善，近高隆湾海边栈道", "id": 87, "amap_nav_url": "https://uri.amap.com/navigation?to=110.800294%2C19.540475%2C%E6%96%87%E5%BA%9C%E6%B5%B7%E5%B2%B8%E5%9B%BD%E9%99%85%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"}, {"day": 11, "type": "300-500档酒店", "name": "海南文昌丽亭酒店", "addr": "文昌市文城镇城西路3号天成文锦里8#楼", "lat": 19.606715, "lng": 110.752025, "price": "¥321/晚起", "rating": "4.9分(1,566条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=128720119&checkIn=2027-01-12&checkOut=2027-01-13", "note": "【1/12-1/13 住1晚 · 停车政策待与酒店确认】1,566条点评4.9超高分！就在文南老街和文昌孔庙旁，品质极佳", "id": 88, "amap_nav_url": "https://uri.amap.com/navigation?to=110.752025%2C19.606715%2C%E6%B5%B7%E5%8D%97%E6%96%87%E6%98%8C%E4%B8%BD%E4%BA%AD%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"}, {"day": 11, "type": "300-500档酒店", "name": "文昌温德姆至尊豪廷大酒店", "addr": "文昌市文城镇银滩路1号", "lat": 19.539778, "lng": 110.840166, "price": "¥464/晚起", "rating": "4.6分(4,623条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=6124571&checkIn=2027-01-12&checkOut=2027-01-13", "note": "【1/12-1/13 住1晚 · 停车政策待与酒店确认】4,623条点评五星标准高隆湾度假酒店，带老人享受一晚很值", "id": 89, "amap_nav_url": "https://uri.amap.com/navigation?to=110.840166%2C19.539778%2C%E6%96%87%E6%98%8C%E6%B8%A9%E5%BE%B7%E5%A7%86%E8%87%B3%E5%B0%8A%E8%B1%AA%E5%BB%B7%E5%A4%A7%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"}, {"day": 11, "type": "300-500档酒店", "name": "文昌南国温德姆花园酒店", "addr": "文昌市高隆湾旅游度假区昌海南路2号", "lat": 19.524803, "lng": 110.809333, "price": "¥488/晚起", "rating": "4.6分(3,834条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=48322752&checkIn=2027-01-12&checkOut=2027-01-13", "note": "【1/12-1/13 住1晚 · 停车政策待与酒店确认】3,834条点评，国际品牌度假酒店，近高隆湾海边", "id": 90, "amap_nav_url": "https://uri.amap.com/navigation?to=110.809333%2C19.524803%2C%E6%96%87%E6%98%8C%E5%8D%97%E5%9B%BD%E6%B8%A9%E5%BE%B7%E5%A7%86%E8%8A%B1%E5%9B%AD%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"}, {"id": 117, "day": 12, "type": "景点", "name": "文昌孔庙（海南第一庙）", "addr": "文昌市文城镇文东里20号", "lat": 19.617297, "lng": 110.753529, "note": "距文南老街仅250米，停一次车即可步行3-5分钟无缝连逛！全国唯一不开南大门的古孔庙，平缓清幽逛45分钟，现场/OTA购票免预约", "amap_nav_url": "https://uri.amap.com/navigation?to=110.753529%2C19.617297%2C%E6%96%87%E6%98%8C%E5%AD%94%E5%BA%99&mode=car&coordinate=gaode&callnative=1"}, {"day": 12, "type": "景点", "name": "文南老街（骑楼廊檐挡雨）", "addr": "文昌市文城镇文南街", "lat": 19.615215, "lng": 110.752752, "note": "南洋骑楼老街，与文昌孔庙仅距250米，停一次车即可步行连逛；廊檐遮阳挡雨，适合上午慢走喝老爸茶", "id": 91, "amap_nav_url": "https://uri.amap.com/navigation?to=110.752752%2C19.615215%2C%E6%96%87%E5%8D%97%E8%80%81%E8%A1%97%EF%BC%88%E9%AA%91%E6%A5%BC%E5%BB%8A%E6%AA%90%E6%8C%A1%E9%9B%A8%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 12, "type": "景点", "name": "海口云洞图书馆/世纪公园（海口最美日落）", "addr": "海口市龙华区世纪广场路1号", "lat": 20.0448, "lng": 110.3125, "note": "约18:05看海口最美海边日落和世纪大桥亮灯，全程平地步道无台阶，非常适合老人散步", "id": 92, "amap_nav_url": "https://uri.amap.com/navigation?to=110.3125%2C20.0448%2C%E6%B5%B7%E5%8F%A3%E4%BA%91%E6%B4%9E%E5%9B%BE%E4%B9%A6%E9%A6%86%2F%E4%B8%96%E7%BA%AA%E5%85%AC%E5%9B%AD%EF%BC%88+%E6%B5%B7%E5%8F%A3%E6%9C%80%E7%BE%8E%E6%97%A5%E8%90%BD%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 12, "type": "备选", "name": "东郊椰林", "addr": "文昌市东郊镇椰林湾路33号", "lat": 19.530677, "lng": 110.864306, "note": "晴天可选短途海边椰林游览", "id": 93, "amap_nav_url": "https://uri.amap.com/navigation?to=110.864306%2C19.530677%2C%E4%B8%9C%E9%83%8A%E6%A4%B0%E6%9E%97&mode=car&coordinate=gaode&callnative=1"}, {"id": 118, "day": 12, "type": "备选", "name": "文昌航天科普中心（龙楼备选）", "addr": "文昌市龙楼镇航天大道东侧", "lat": 19.650802, "lng": 110.943026, "note": "与东郊椰林同在龙楼片区，全室内空调展馆（火箭残骸与1:1空间站展品），无需预约随买随进，70岁以上凭身份证免票（以现场为准）", "amap_nav_url": "https://uri.amap.com/navigation?to=110.943026%2C19.650802%2C%E6%96%87%E6%98%8C%E8%88%AA%E5%A4%A9%E7%A7%91%E6%99%AE%E4%B8%AD%E5%BF%83&mode=car&coordinate=gaode&callnative=1"}, {"day": 12, "type": "美食小吃", "name": "文南老街老爸茶 & 正宗白切文昌鸡", "addr": "文昌市文城镇文南街/文建路一带", "lat": 19.614, "lng": 110.7535, "note": "上午逛老街喝老爸茶（旺溪中西茶店等），午饭吃正宗白切文昌鸡配鸡油饭（肉质软嫩清淡）", "id": 94, "amap_nav_url": "https://uri.amap.com/navigation?to=110.7535%2C19.614%2C%E6%96%87%E5%8D%97%E8%80%81%E8%A1%97%E8%80%81%E7%88%B8%E8%8C%B6+%26+%E6%AD%A3%E5%AE%97%E7%99%BD%E5%88%87%E6%96%87%E6%98%8C%E9%B8%A1&mode=car&coordinate=gaode&callnative=1"}, {"day": 12, "type": "超市补给", "name": "【主力补给3】海口大润发（国兴店）/ 旺佳旺超市", "addr": "海口市琼山区国兴大道与龙华区", "lat": 20.0172, "lng": 110.3585, "note": "返程前最后大补给：一站买齐椰子糖、椰子粉、兴隆咖啡、白胡椒粉等海南手信，比景区便宜且正规", "id": 95, "amap_nav_url": "https://uri.amap.com/navigation?to=110.3585%2C20.0172%2C%E3%80%90%E4%B8%BB%E5%8A%9B%E8%A1%A5%E7%BB%993%E3%80%91%E6%B5%B7%E5%8F%A3%E5%A4%A7%E6%B6%A6%E5%8F%91%EF%BC%88%E5%9B%BD%E5%85%B4%E5%BA%97%EF%BC%89%2F+%E6%97%BA%E4%BD%B3%E6%97%BA%E8%B6%85%E5%B8%82&mode=car&coordinate=gaode&callnative=1"}, {"day": 12, "type": "200-300档酒店", "name": "宝来威酒店(骑楼老街海南大学东门店)", "addr": "海口市美兰区人民大道28号海甸大厦4楼", "lat": 20.054465, "lng": 110.340043, "price": "¥148/晚起", "rating": "4.8分(972条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=121741513&checkIn=2027-01-13&checkOut=2027-01-16", "note": "【1/13-1/16 连住3晚 · 停车政策待与酒店确认】972条点评4.8高分，性价比极高，去骑楼老街车程约10分钟", "id": 96, "amap_nav_url": "https://uri.amap.com/navigation?to=110.340043%2C20.054465%2C%E5%AE%9D%E6%9D%A5%E5%A8%81%E9%85%92%E5%BA%97%28%E9%AA%91%E6%A5%BC%E8%80%81%E8%A1%97%E6%B5%B7%E5%8D%97%E5%A4%A7%E5%AD%A6%E4%B8%9C%E9%97%A8%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 12, "type": "200-300档酒店", "name": "爱丽智慧酒店(海口友谊商业广场骑楼老街店)", "addr": "海口市龙华区大同路2-1号友谊商业广场一楼", "lat": 20.037811, "lng": 110.338129, "price": "¥150/晚起", "rating": "4.6分(3,254条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=103296506&checkIn=2027-01-13&checkOut=2027-01-16", "note": "【1/13-1/16 连住3晚 · 停车政策待与酒店确认】3,254条点评口碑稳，步行230米即到骑楼老街，逛街吃饭极方便", "id": 97, "amap_nav_url": "https://uri.amap.com/navigation?to=110.338129%2C20.037811%2C%E7%88%B1%E4%B8%BD%E6%99%BA%E6%85%A7%E9%85%92%E5%BA%97%28%E6%B5%B7%E5%8F%A3%E5%8F%8B%E8%B0%8A%E5%95%86%E4%B8%9A%E5%B9%BF%E5%9C%BA%E9%AA%91%E6%A5%BC%E8%80%81%E8%A1%97%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 12, "type": "200-300档酒店", "name": "非繁城品酒店(海口骑楼老街六合大厦店)", "addr": "海口市美兰区和平南路35号六合大厦", "lat": 20.037222, "lng": 110.353056, "price": "¥137/晚起", "rating": "4.6分(1,584条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=75461861&checkIn=2027-01-13&checkOut=2027-01-16", "note": "【1/13-1/16 连住3晚 · 停车政策待与酒店确认】锦江旗下连锁品牌，1,584条点评，去骑楼老街近", "id": 98, "amap_nav_url": "https://uri.amap.com/navigation?to=110.353056%2C20.037222%2C%E9%9D%9E%E7%B9%81%E5%9F%8E%E5%93%81%E9%85%92%E5%BA%97%28%E6%B5%B7%E5%8F%A3%E9%AA%91%E6%A5%BC%E8%80%81%E8%A1%97%E5%85%AD%E5%90%88%E5%A4%A7%E5%8E%A6%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"}, {"day": 12, "type": "300-500档酒店", "name": "海口万国大都会骑楼老街亚朵酒店", "addr": "海口市龙华区大同路24号万国大都会A座8层", "lat": 20.032156, "lng": 110.338759, "price": "¥403/晚起", "rating": "4.8分(1,999条)", "ctrip_url": "https://hotels.ctrip.com/hotels/detail/?hotelId=120750482&checkIn=2027-01-13&checkOut=2027-01-16", "note": "【1/13-1/16 连住3晚 · 停车政策待与酒店确认】1,999条点评4.8高分！亚朵床品隔音好，步行即达骑楼老街", "id": 99, "amap_nav_url": "https://uri.amap.com/navigation?to=110.338759%2C20.032156%2C%E6%B5%B7%E5%8F%A3%E4%B8%87%E5%9B%BD%E5%A4%A7%E9%83%BD%E4%BC%9A%E9%AA%91%E6%A5%BC%E8%80%81%E8%A1%97%E4%BA%9A%E6%9C%B5%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"}, {"day": 13, "type": "景点", "name": "雷琼海口火山群世界地质公园", "addr": "海口市秀英区石山镇风景路89号", "lat": 19.927625, "lng": 110.221197, "note": "晴好时上午游览2-3小时（买观光车，台阶量力而行）；65岁以上老人免首道门票", "id": 101, "amap_nav_url": "https://uri.amap.com/navigation?to=110.221197%2C19.927625%2C%E9%9B%B7%E7%90%BC%E6%B5%B7%E5%8F%A3%E7%81%AB%E5%B1%B1%E7%BE%A4%E4%B8%96%E7%95%8C%E5%9C%B0%E8%B4%A8%E5%85%AC%E5%9B%AD&mode=car&coordinate=gaode&callnative=1"}, {"id": 119, "day": 13, "type": "备选", "name": "海口五公祠（海南第一楼·文化线）", "addr": "海口市琼山区海府路169号", "lat": 20.006694, "lng": 110.359761, "note": "距海南省博物馆仅5分钟车程！2026年7月修缮重开，园林平缓纪念苏东坡等五公；散客免预约现场购票（70岁以上免票），适合替代火山口或与省博连逛", "amap_nav_url": "https://uri.amap.com/navigation?to=110.359761%2C20.006694%2C%E6%B5%B7%E5%8F%A3%E4%BA%94%E5%85%AC%E7%A5%A0&mode=car&coordinate=gaode&callnative=1"}, {"day": 13, "type": "景点", "name": "海口骑楼老街（骑楼廊檐挡雨）", "addr": "海口市龙华区中山路", "lat": 20.042682, "lng": 110.342036, "note": "下午15:30后逛骑楼老街、买手信，向北步行3分钟即达海口钟楼，小雨也能在骑楼廊下逛", "id": 102, "amap_nav_url": "https://uri.amap.com/navigation?to=110.342036%2C20.042682%2C%E6%B5%B7%E5%8F%A3%E9%AA%91%E6%A5%BC%E8%80%81%E8%A1%97%EF%BC%88%E9%AA%91%E6%A5%BC%E5%BB%8A%E6%AA%90%E6%8C%A1%E9%9B%A8%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"id": 120, "day": 13, "type": "景点", "name": "海口钟楼（骑楼步行顺路）", "addr": "海口市龙华区长堤路（骑楼老街北侧）", "lat": 20.044102, "lng": 110.342121, "note": "与海口骑楼老街隔街相望，逛完老街向北步行约3分钟即可打卡百年红砖报时钟楼与海口湾傍晚灯光，免费免预约，共用老街停车", "amap_nav_url": "https://uri.amap.com/navigation?to=110.342121%2C20.044102%2C%E6%B5%B7%E5%8F%A3%E9%92%9F%E6%A5%BC&mode=car&coordinate=gaode&callnative=1"}, {"day": 13, "type": "美食小吃", "name": "骑楼老街/水巷口小吃（辣汤饭/老爸茶/海南粉）", "addr": "海口市龙华区水巷口/博爱南路", "lat": 20.0438, "lng": 110.3442, "note": "海口地道小吃集中地：水巷口辣汤饭（胡椒猪杂汤配饭，暖胃）、聚福安/恒兴发老爸茶、老盐柠檬水、海南粉", "id": 103, "amap_nav_url": "https://uri.amap.com/navigation?to=110.3442%2C20.0438%2C%E9%AA%91%E6%A5%BC%E8%80%81%E8%A1%97%2F%E6%B0%B4%E5%B7%B7%E5%8F%A3%E5%B0%8F%E5%90%83%EF%BC%88%E8%BE%A3%E6%B1%A4%E9%A5%AD%2F%E8%80%81%E7%88%B8%E8%8C%B6%2F%E6%B5%B7%E5%8D%97%E7%B2%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 13, "type": "雨天室内", "name": "海南省博物馆（雨天室内首选）", "addr": "海口市琼山区国兴大道76号（博物馆官网现列地址）", "lat": 20.0149, "lng": 110.3698, "note": "下雨天替代火山口的绝佳室内去处：免费预约、全室内恒温有电梯，展示海南历史与黎苗文化（周一闭馆，1/14周四正常开）", "id": 104, "amap_nav_url": "https://uri.amap.com/navigation?to=110.3698%2C20.0149%2C%E6%B5%B7%E5%8D%97%E7%9C%81%E5%8D%9A%E7%89%A9%E9%A6%86%EF%BC%88%E9%9B%A8%E5%A4%A9%E5%AE%A4%E5%86%85%E9%A6%96%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 15, "type": "还车点", "name": "神州租车（海口火车站自助点）", "addr": "海口市秀英区粤海大道海口火车站北侧停车场", "lat": 20.028343, "lng": 110.16257, "note": "十五天方案计划1月16日在海口站乘火车，日期以票面为准。建议列车发车前至少90分钟抵达站北侧还车点，按订单确认专属车位、验车及钥匙交接；再步行进站、安检候车。不是海口东站，也不是秀英站。", "id": 105, "amap_nav_url": "https://uri.amap.com/navigation?to=110.16257%2C20.028343%2C%E7%A5%9E%E5%B7%9E%E7%A7%9F%E8%BD%A6%EF%BC%88%E6%B5%B7%E5%8F%A3%E7%81%AB%E8%BD%A6%E7%AB%99%E8%87%AA%E5%8A%A9%E7%82%B9%EF%BC%89&mode=car&coordinate=gaode&callnative=1", "tel": "17898971879", "source_url": "https://service.zuche.com/city/search.do?enName=haikou", "source_label": "神州官网网点查询（2026-12-09）"}];
const DAILY_GUIDES = [{"day": 1, "date": "1月2日 周六", "route": "凤凰机场 → 崖州古城 → 大小洞天 → 崖州湾", "drive": "机场→崖州约 45 分钟 (40km)", "morning": "上午抵达凤凰机场，前往【神州租车凤凰机场T1/T3服务点】：三亚市天涯区凤凰机场贵宾楼对面（门店17898991645，按订单确认接驳 / 步行指引）。绕车拍视频后，到【崖州招商花园里商超】补齐饮水、牛奶、面包、水果和纸巾。", "afternoon": "在崖城老街吃午饭（崖州港门粉），顺路1公里逛【崖州古城（文明门/崖城学宫）】（免费免预约，约30-45分钟），随后入住午休；15:00后入园【大小洞天】（乘观光车，游玩约2.5小时，避开烈日）。", "sunset": "18:10 崖州湾 / 大小洞天日落", "meals": "午：崖城港门粉/家常菜 ｜ 晚：招商花园里或酒店周边简餐。", "bring": "首日落地补齐车上饮水与水果。", "rain": "不进大小洞天，直接酒店午休 + 逛【招商花园里】室内商场吃晚饭。", "stay": "崖州/南山附近（1/2～1/3，住 1 晚）", "city": "崖州", "hotelDay": 1, "scenic": [{"name": "大小洞天旅游区", "day": "Day 1 (1/2)", "duration": "2.5～3 小时", "ticket": "门票免费（需实名预约），景区观光车约 ¥28/人（强烈建议购买）。", "wheelchair": "景区主路较平缓，礁石拍照点不要让老人攀爬。", "route_steps": ["景区大门", "乘观光车", "南山不老松/小洞天", "海边椰林步道", "灯塔/天空之门远观", "乘车出园看日落"], "tips": "建议 15:00 后入园避开暴晒，全程坐观光车到海边平地散步拍照，18:10 左右顺便看崖州湾日落。", "lat": 18.305968, "lng": 109.155969, "miniapp": "三亚大小洞天旅游区", "parking_ids": ["dongtian"], "intro": "三亚西南海岸 5A 山海景区，以海蚀奇石、摩崖石刻、道教文化与崖州湾海景闻名；中午顺路可先逛崖城老街旁的崖州古城（免费免预约）。", "booking": "官网列有“0元购入园”，出行前在大小洞天官网（sanyapark.com）或“三亚大小洞天旅游区”公众号实名领0元票；观光车约¥28/人另购。"}], "parking": [{"id": "yazhou-ancient", "point_ids": [107], "days": [1], "day": "Day 1", "spot": "崖州古城（文明门 / 崖城学宫，顺路）", "park": "崖州古城文明门周边停车场（选点确认）", "city": "三亚", "addr": "三亚市崖州区崖城村崖保路（G225）文明门南侧周边", "fee": "现行收费待确认，以现场公示为准", "status": "古城位置已查；车行入口待选点确认", "tip": "距吃港门粉的崖城老街仅约1公里；车停文明门外正规停车位后步行进古城，勿驶入古城窄巷。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B038300GWH"}], "checked": "2026-12-12", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E5%B4%96%E5%B7%9E%E5%8F%A4%E5%9F%8E%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "停车场地图点位可查", "id": "dongtian", "point_ids": [2], "days": [1], "spot": "大小洞天 / 崖州湾日落（园内）", "park": "南山大小洞天旅游区停车场", "city": "三亚", "addr": "三亚市崖州区崖城镇南山大小洞天旅游区北侧", "lat": 18.30527, "lng": 109.156317, "tip": "优先在大小洞天园内海边看日落，不必再开车找崖州湾野停车位；若另去海滩，先向所住酒店确认停车入口。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B0FFL20M9A"}], "checked": "2026-12-09", "day": "Day 1", "nav_label": "导航停车场", "amap_nav_url": "https://uri.amap.com/navigation?to=109.156317%2C18.30527%2C%E5%8D%97%E5%B1%B1%E5%A4%A7%E5%B0%8F%E6%B4%9E%E5%A4%A9%E6%97%85%E6%B8%B8%E5%8C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "需在高德选点核对车行入口", "id": "garden", "point_ids": [4, 5], "days": [1], "spot": "崖州招商花园里（雨天 / 补给）", "park": "崖州招商花园里地下停车场", "city": "三亚", "addr": "三亚市崖州区创意路9号招商花园里商业区", "tip": "按现场车库入口标识进入；酒店住客的停车权益不能直接当作商场访客免费政策。", "sources": [{"label": "同址馨乐庭酒店资料", "url": "https://hotels.ctrip.com/hotels/detail/?hotelId=120745448&checkIn=2027-01-02&checkOut=2027-01-03"}], "checked": "2026-12-09", "day": "Day 1", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E5%B4%96%E5%B7%9E%E6%8B%9B%E5%95%86%E8%8A%B1%E5%9B%AD%E9%87%8C%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"}], "foods": [{"day": 1, "type": "美食小吃", "name": "崖城老街小吃（港门粉/虾饼/清补凉）", "addr": "三亚市崖州区崖城水南大道/老街一带", "lat": 18.376642, "lng": 109.157625, "note": "午饭或晚饭推荐：崖州港门粉（海鲜清汤米粉，鲜甜不辣，很适合老人）、虾饼、清补凉", "id": 3, "amap_nav_url": "https://uri.amap.com/navigation?to=109.157625%2C18.376642%2C%E5%B4%96%E5%9F%8E%E8%80%81%E8%A1%97%E5%B0%8F%E5%90%83%EF%BC%88%E6%B8%AF%E9%97%A8%E7%B2%89%2F%E8%99%BE%E9%A5%BC%2F%E6%B8%85%E8%A1%A5%E5%87%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}], "supplies": [{"day": 1, "type": "超市补给", "name": "【主力补给1】崖州招商花园里商超", "addr": "三亚市崖州区创意路招商花园里", "lat": 18.3348, "lng": 109.1652, "note": "地下车库极大好停车！建议落地第一站买整箱矿泉水(24瓶)、常温纯牛奶、面包、水果和纸巾放后备箱", "id": 4, "amap_nav_url": "https://uri.amap.com/navigation?to=109.1652%2C18.3348%2C%E3%80%90%E4%B8%BB%E5%8A%9B%E8%A1%A5%E7%BB%991%E3%80%91%E5%B4%96%E5%B7%9E%E6%8B%9B%E5%95%86%E8%8A%B1%E5%9B%AD%E9%87%8C%E5%95%86%E8%B6%85&mode=car&coordinate=gaode&callnative=1"}], "rainSpots": [{"day": 1, "type": "雨天室内", "name": "崖州招商花园里（雨天室内备选）", "addr": "三亚市崖州区创意路与科技城片区", "lat": 18.3345, "lng": 109.1647, "note": "下雨天不进大小洞天时的室内备选：吃午晚饭、逛超市、带老人避雨歇脚", "id": 5, "amap_nav_url": "https://uri.amap.com/navigation?to=109.1647%2C18.3345%2C%E5%B4%96%E5%B7%9E%E6%8B%9B%E5%95%86%E8%8A%B1%E5%9B%AD%E9%87%8C%EF%BC%88%E9%9B%A8%E5%A4%A9%E5%AE%A4%E5%86%85%E5%A4%87%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}], "spots": [{"day": 1, "type": "机场", "name": "三亚凤凰国际机场", "addr": "三亚市天涯区凤凰路", "lat": 18.303648, "lng": 109.41682, "note": "1月2日上午抵达；取车请使用单独的神州租车服务点地址，机场航站楼不是取车车位。", "id": 1, "amap_nav_url": "https://uri.amap.com/navigation?to=109.41682%2C18.303648%2C%E4%B8%89%E4%BA%9A%E5%87%A4%E5%87%B0%E5%9B%BD%E9%99%85%E6%9C%BA%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}, {"id": 106, "day": 1, "type": "取车点", "name": "神州租车（三亚凤凰机场T1/T3服务点）", "addr": "三亚市天涯区凤凰机场贵宾楼对面", "lat": 18.307937, "lng": 109.42662, "note": "1月2日上午取车。神州官网T1、T3服务点当前列出同一地址和坐标，均标注24H；按订单核对所订服务点、到达航站楼及步行或接驳指引，不直接套用旧攻略的海航快捷酒店地址。", "tel": "17898991645", "source_url": "https://service.zuche.com/city/search.do?enName=sanya", "source_label": "神州官网网点查询（2026-12-09）", "amap_nav_url": "https://uri.amap.com/navigation?to=109.42662%2C18.307937%2C%E7%A5%9E%E5%B7%9E%E7%A7%9F%E8%BD%A6%EF%BC%88%E4%B8%89%E4%BA%9A%E5%87%A4%E5%87%B0%E6%9C%BA%E5%9C%BAT1%2FT3%E6%9C%8D%E5%8A%A1%E7%82%B9%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"id": 107, "day": 1, "type": "景点", "name": "崖州古城（文明门/崖城学宫）", "addr": "三亚市崖州区崖城村崖保路(G225)", "lat": 18.370693, "lng": 109.166017, "note": "距吃港门粉的崖城老街仅约1公里顺路零绕路；中国最南端古城与孔庙（崖城学宫，国保单位），免费免预约（周一常闭馆，Day 1周六开放），平缓逛30-45分钟", "amap_nav_url": "https://uri.amap.com/navigation?to=109.166017%2C18.370693%2C%E5%B4%96%E5%B7%9E%E5%8F%A4%E5%9F%8E%EF%BC%88%E6%96%87%E6%98%8E%E9%97%A8/%E5%B4%96%E5%9F%8E%E5%AD%A6%E5%AE%AB%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 1, "type": "景点", "name": "大小洞天旅游区（傍晚看日落）", "addr": "三亚市崖州区崖城", "lat": 18.305968, "lng": 109.155969, "note": "15:00入园乘观光车避开烈日，18:10左右可在海边或崖州湾看日落", "id": 2, "amap_nav_url": "https://uri.amap.com/navigation?to=109.155969%2C18.305968%2C%E5%A4%A7%E5%B0%8F%E6%B4%9E%E5%A4%A9%E6%97%85%E6%B8%B8%E5%8C%BA%EF%BC%88%E5%82%8D%E6%99%9A%E7%9C%8B%E6%97%A5%E8%90%BD%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}]}, {"day": 2, "date": "1月3日 周日", "route": "崖州 → 南山文化旅游区 → 三亚湾", "drive": "崖州→南山 15 分 → 三亚湾 40 分", "morning": "8:30 左右入园【南山文化旅游区】（务必买观光车票，65岁以上免首道门票）。重点游览海上观音广场、三十三观音堂与南山寺，不追求每站都下。", "afternoon": "中午直接在景区内【缘起楼】吃素斋自助或素面，清淡省心；15:30 左右出园，开车前往三亚湾办理入住。", "sunset": "18:10 椰梦长廊海边日落", "meals": "午：南山缘起楼素斋 ｜ 晚：三亚湾/第一市场周边（抱罗粉、椰子鸡、清补凉）。", "bring": "随身带保温杯热水、小面包/坚果防低血糖；如需轮椅可在游客中心免费借。", "rain": "南山遇小雨先逛海上观音圆通宝殿（室内）+ 素斋；中大雨提前去三亚湾入住。", "stay": "三亚湾中西段（1/3～1/5，连住 2 晚）", "city": "南山 · 三亚湾", "hotelDay": 2, "scenic": [{"name": "南山文化旅游区", "day": "Day 2 (1/3)", "duration": "4～5 小时", "ticket": "成人约 ¥129～145（含观光车套票约 ¥159）；65岁以上老人凭身份证免首道门票，观光车约 ¥30 另购。", "wheelchair": "游客中心可免费租借轮椅（押身份证/少量押金），主干道平缓。", "route_steps": ["不二法门入口", "乘观光车", "海上观音广场(核心)", "缘起楼素斋(午餐)", "南山寺/三十三观音堂", "乘车返出口"], "tips": "园区单程超 4 公里，带老人**务必买观光车票**！核心只下「海上观音」和「南山寺」两站即可，长寿谷等偏远站可跳过，午饭直接在缘起楼解决。", "lat": 18.298438, "lng": 109.210668, "miniapp": "海南南山文化旅游", "parking_ids": ["nanshan"], "intro": "以108米海上观音圣像、南山寺及热带佛教园林著称的大型 5A 景区，园区辽阔需留大半天。", "booking": "建议提前通过南山官网（nanshan.com）或官方微信公众号“海南南山旅游”购票，按上午/下午票面时段刷购票人二代身份证入园。"}], "parking": [{"fee": "现行收费待确认，以现场公示为准", "status": "停车场地图点位可查", "id": "nanshan", "point_ids": [13, 15], "days": [2], "spot": "南山文化旅游区（含观音 / 南山寺 / 素斋）", "park": "三亚南山文化旅游区接驳停车场", "city": "三亚", "addr": "三亚市崖州区如意大道、南山景区大门G225国道南侧停车片区", "lat": 18.305348, "lng": 109.209286, "tip": "按现场分流进入P1—P5自驾停车区，再免费乘接驳车到游客中心；免费的是接驳车，不代表停车免费。不要直接开到不二法门。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B0LKL58OJ0"}, {"label": "三亚旅文局停车分流通告", "url": "https://lwj.sanya.gov.cn/wljsite/gzdt/202505/099bd94c89ae4c97a011fafbd7a1bebd.shtml"}], "checked": "2026-12-09", "day": "Day 2", "nav_label": "导航停车场", "amap_nav_url": "https://uri.amap.com/navigation?to=109.209286%2C18.305348%2C%E4%B8%89%E4%BA%9A%E5%8D%97%E5%B1%B1%E6%96%87%E5%8C%96%E6%97%85%E6%B8%B8%E5%8C%BA%E6%8E%A5%E9%A9%B3%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "停车场地图点位可查", "id": "coconut", "point_ids": [14], "days": [2], "spot": "椰梦长廊（三亚湾）", "park": "椰梦长廊停车场", "city": "三亚", "addr": "三亚市天涯区三亚湾路116号椰梦长廊东南角", "lat": 18.272941, "lng": 109.478684, "tip": "停正规停车场后去海边；若酒店就在三亚湾，优先把车留在酒店步行过去。三亚湾路不可随意临停。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B0HGCUJCYN"}], "checked": "2026-12-09", "day": "Day 2", "nav_label": "导航停车场", "amap_nav_url": "https://uri.amap.com/navigation?to=109.478684%2C18.272941%2C%E6%A4%B0%E6%A2%A6%E9%95%BF%E5%BB%8A%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}], "foods": [{"day": 2, "type": "美食小吃", "name": "南山缘起楼素斋", "addr": "南山文化旅游区内", "lat": 18.2975, "lng": 109.2098, "note": "午饭直接在景区内吃素斋自助或素面，清淡易消化、免去往返奔波，下雨天也可在此避雨", "id": 15, "amap_nav_url": "https://uri.amap.com/navigation?to=109.2098%2C18.2975%2C%E5%8D%97%E5%B1%B1%E7%BC%98%E8%B5%B7%E6%A5%BC%E7%B4%A0%E6%96%8B&mode=car&coordinate=gaode&callnative=1"}, {"day": 2, "type": "美食小吃", "name": "三亚第一市场/群众街小吃片区", "addr": "三亚市天涯区新建街与群众街一带", "lat": 18.2485, "lng": 109.507, "note": "晚餐或小吃推荐：抱罗粉、椰奶清补凉、海南粉、水果炒冰、椰子鸡火锅（清淡不油腻）", "id": 16, "amap_nav_url": "https://uri.amap.com/navigation?to=109.507%2C18.2485%2C%E4%B8%89%E4%BA%9A%E7%AC%AC%E4%B8%80%E5%B8%82%E5%9C%BA%2F%E7%BE%A4%E4%BC%97%E8%A1%97%E5%B0%8F%E5%90%83%E7%89%87%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"}], "supplies": [{"day": 2, "type": "超市补给", "name": "三亚旺豪超市（胜利广场店）", "addr": "三亚市天涯区胜利路与建港路交叉口", "lat": 18.2439, "lng": 109.5062, "note": "三亚本地口碑极好的大型超市，特产/水果/干粮齐全，适合采购次日上西岛的干粮和饮用水", "id": 17, "amap_nav_url": "https://uri.amap.com/navigation?to=109.5062%2C18.2439%2C%E4%B8%89%E4%BA%9A%E6%97%BA%E8%B1%AA%E8%B6%85%E5%B8%82%EF%BC%88%E8%83%9C%E5%88%A9%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}], "rainSpots": [], "spots": [{"day": 2, "type": "景点", "name": "南山文化旅游区", "addr": "三亚市崖州区南山村", "lat": 18.298438, "lng": 109.210668, "note": "8:30入园，务必买观光车票；65岁以上免首道门票；15:30出园直接开赴三亚湾看日落", "id": 13, "amap_nav_url": "https://uri.amap.com/navigation?to=109.210668%2C18.298438%2C%E5%8D%97%E5%B1%B1%E6%96%87%E5%8C%96%E6%97%85%E6%B8%B8%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"}, {"day": 2, "type": "景点", "name": "椰梦长廊（经典海边日落）", "addr": "三亚市天涯区三亚湾路", "lat": 18.26767, "lng": 109.485379, "note": "17:40-18:20看海南最经典日落，步道平缓有长椅，老人散步极舒服", "id": 14, "amap_nav_url": "https://uri.amap.com/navigation?to=109.485379%2C18.26767%2C%E6%A4%B0%E6%A2%A6%E9%95%BF%E5%BB%8A%EF%BC%88+%E7%BB%8F%E5%85%B8%E6%B5%B7%E8%BE%B9%E6%97%A5%E8%90%BD%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}]}, {"day": 3, "date": "1月4日 周一", "route": "天涯片区顺路游（西岛备选 / 天涯海角 → 天涯镇）", "drive": "三亚湾→肖旗港约 20 分钟", "morning": "方案A（最省力）：上午睡到自然醒。方案B（晴好无风不晕船）：上午从肖旗港乘船上【西岛】（买岛上观光车，游玩4～5小时下午返程）。", "afternoon": "肖旗港—天涯海角—天涯镇同在5公里滨海线上！不上西岛时，14:30先逛【天涯海角游览区】（0元实名票+观光车，1.5～2小时），16:40顺路开5分钟到【天涯镇】喝茶逛蓝白小巷；上西岛者下岛后体力足也可顺路去天涯镇看日落。", "sunset": "18:10 天涯镇或椰梦长廊日落", "meals": "午：西岛简餐或三亚湾家常菜 ｜ 晚：三亚湾周边家常菜/小吃。", "bring": "上西岛必自带干粮（面包、卤蛋、水果）与温水，岛上餐饮选择少且贵；可在旺豪超市提前买。", "rain": "取消西岛，改为【三亚海旅免税城（室内）】逛逛休息、吃椰子鸡火锅。", "stay": "继续住三亚湾（连住第 2 晚，可集中洗一次衣服）", "city": "三亚湾 · 西岛", "hotelDay": 2, "scenic": [{"name": "西岛海洋文化旅游区（备选）", "day": "Day 3 (1/4)", "duration": "4～5 小时", "ticket": "成人门船票约 ¥98；老人优惠以当天窗口为准（船票一般需另付），岛上观光车必买。", "wheelchair": "上下渡船需走跳板，轮椅较不便；晕船或大风浪直接取消。", "route_steps": ["肖旗港游客中心", "乘渡船(约15分)", "西岛渔村(逛吃)", "乘环岛观光车", "牛王岭观景(量力)", "15:30前乘船离岛"], "tips": "导航务必搜「西岛游客中心/肖旗港」而非海上西岛。**自带面包水果和水**，不参加水上刺激项目，15:30 前坐船离岛避开返程排队。", "lat": 18.29168, "lng": 109.368977, "miniapp": "三亚西岛海洋文化旅游区", "parking_ids": ["west-island"], "intro": "肖旗港乘船15分钟登岛的珊瑚老渔村与牛王岭海岛景观，与天涯海角、天涯镇同在三亚西段5公里滨海线上。", "booking": "需实名购买门船票，在西岛官网（syxidao.com）或官方小程序/正规平台提前1小时下单；出发前先核对风浪与航班。"}, {"name": "天涯海角游览区 & 天涯镇（顺路串联）", "day": "Day 3 (1/4)", "duration": "3～3.5 小时", "intro": "两处相距仅5分钟车程：天涯海角是三亚经典5A滨海石刻地标，天涯镇是紧邻其西侧的蓝白海边渔村小镇，同线安排最省力。", "booking": "天涯海角免门票但须实名领0元票（关注“天涯海角游览区”微信公众号点“0元门票”，70岁以上刷身份证直入）；天涯镇免费免预约。", "ticket": "天涯海角0元票（观光车另购）；天涯镇免费开放。", "wheelchair": "天涯海角园内平坦可乘观光车；天涯镇主街较平缓，临海小巷略窄慢行即可。", "route_steps": ["14:30 天涯海角2号停车场", "乘观光车看天涯石/海角石", "16:30 顺路开5分赴天涯镇", "逛蓝白海边小巷", "18:10 海边喝茶看日落"], "tips": "若当天上午上了西岛，下午下岛后视老人体力直接去天涯镇看日落即可，不必贪多连刷三个点。", "lat": 18.294, "lng": 109.3502, "miniapp": "天涯海角游览区", "parking_ids": ["tianya-haijiao", "tianya"]}], "parking": [{"fee": "现行收费待确认，以现场公示为准", "status": "需在高德选点核对车行入口", "id": "west-island", "point_ids": [24], "days": [3], "spot": "西岛（备选）", "park": "肖旗港码头停车场", "city": "三亚", "addr": "三亚市天涯区三亚湾路肖旗港码头，西岛景区陆地售票处旁", "tip": "在高德确认陆地码头停车场入口，不要选海上的“西岛景区”位置；停车后步行到售票处乘船。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B0K2YCK9SK"}], "checked": "2026-12-09", "day": "Day 3", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E8%82%96%E6%97%97%E6%B8%AF%E7%A0%81%E5%A4%B4%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"}, {"id": "tianya-haijiao", "point_ids": [108], "days": [3], "day": "Day 3", "spot": "天涯海角游览区（顺路主线）", "park": "天涯海角游览区2号停车场", "city": "三亚", "addr": "三亚市天涯区天涯海角游览区正对面自驾停车场（另设西门停车场近天涯镇）", "lat": 18.294874, "lng": 109.351734, "fee": "现行收费待确认，以现场公示为准", "status": "停车场地图点位可查", "tip": "优先停正对面2号停车场进主入口；若想逛完直接衔接天涯镇，也可留意西门停车场（环岛旅游公路与东三街交叉口西南100米，紧邻天涯镇）。", "sources": [{"label": "高德地点资料(2号)", "url": "https://ditu.amap.com/place/B0FFG9V7XO"}, {"label": "高德地点资料(西门)", "url": "https://ditu.amap.com/place/B0JRTH16C1"}], "checked": "2026-12-12", "nav_label": "导航停车场", "amap_nav_url": "https://uri.amap.com/navigation?to=109.351734%2C18.294874%2C%E5%A4%A9%E6%B6%AF%E6%B5%B7%E8%A7%92%E6%B8%B8%E8%A7%88%E5%8C%BA2%E5%8F%B7%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "停车场地图点位可查", "id": "tianya", "point_ids": [25], "days": [3], "spot": "天涯镇（顺路日落）", "park": "天涯小镇停车场", "city": "三亚", "addr": "三亚市天涯区马岭街94号", "lat": 18.304167, "lng": 109.338537, "tip": "停车后步行进镇逛蓝白小巷看日落，勿驶入窄巷；距天涯海角2号停车场仅约5分钟车程。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B0J3ZMWDF8"}], "checked": "2026-12-09", "day": "Day 3", "nav_label": "导航停车场", "amap_nav_url": "https://uri.amap.com/navigation?to=109.338537%2C18.304167%2C%E5%A4%A9%E6%B6%AF%E5%B0%8F%E9%95%87%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "需在高德选点核对车行入口", "id": "hailv", "point_ids": [26], "days": [3], "spot": "三亚海旅免税城（雨天）", "park": "三亚海旅免税城停车场", "city": "三亚", "addr": "三亚市吉阳区迎宾路303号海旅免税城", "tip": "选择顾客车库入口；停车收费、免费时长和消费减免需向商场确认，不能沿用旧的“免费停车”说法。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B0G3JZ4K0X"}], "checked": "2026-12-09", "day": "Day 3", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E4%B8%89%E4%BA%9A%E6%B5%B7%E6%97%85%E5%85%8D%E7%A8%8E%E5%9F%8E%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"}], "foods": [], "supplies": [], "rainSpots": [{"day": 3, "type": "雨天室内", "name": "三亚海旅免税城（雨天室内备选）", "addr": "三亚市吉阳区迎宾路303号", "lat": 18.289958, "lng": 109.529055, "note": "下雨或大风停航时的室内备选：空调电梯齐全，好停车、有餐饮和休息区", "id": 26, "amap_nav_url": "https://uri.amap.com/search?keyword=%E4%B8%89%E4%BA%9A%E6%B5%B7%E6%97%85%E5%85%8D%E7%A8%8E%E5%9F%8E&city=%E4%B8%89%E4%BA%9A&callnative=1"}], "spots": [{"day": 3, "type": "备选", "name": "肖旗港码头（西岛游客中心）", "addr": "三亚市天涯区天涯镇马岭社区", "lat": 18.29168, "lng": 109.368977, "note": "西岛备选日：导航到码头而非海岛；天气平稳、老人不晕船再上岛，下岛后若体力足可顺路5分钟去天涯镇看日落", "id": 24, "amap_nav_url": "https://uri.amap.com/navigation?to=109.368977%2C18.29168%2C%E8%82%96%E6%97%97%E6%B8%AF%E7%A0%81%E5%A4%B4%EF%BC%88%E8%A5%BF%E5%B2%9B%E6%B8%B8%E5%AE%A2%E4%B8%AD%E5%BF%83%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"id": 108, "day": 3, "type": "景点", "name": "天涯海角游览区（0元票需预约）", "addr": "三亚市天涯区天涯镇马岭山脚下", "lat": 18.294, "lng": 109.3502, "note": "三亚标志性5A滨海景区，与天涯镇仅距5分钟车程；门票免费但需在“天涯海角游览区”公众号领0元实名票（70岁以上刷身份证直入），乘观光车平缓打卡天涯石/海角石", "amap_nav_url": "https://uri.amap.com/navigation?to=109.3502%2C18.294%2C%E5%A4%A9%E6%B6%AF%E6%B5%B7%E8%A7%92%E6%B8%B8%E8%A7%88%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"}, {"day": 3, "type": "景点", "name": "天涯镇（蓝白海边小镇·日落）", "addr": "三亚市天涯区马岭社区天涯镇（地图标记为马岭街94号停车场）", "lat": 18.304167, "lng": 109.338537, "note": "距天涯海角仅5分钟车程：蓝白海边小巷喝茶慢逛看18:10日落，与西岛/天涯海角同在5公里滨海线上", "id": 25, "amap_nav_url": "https://uri.amap.com/search?keyword=%E5%A4%A9%E6%B6%AF%E9%95%87%20%E9%A9%AC%E5%B2%AD%E8%A1%97&city=%E4%B8%89%E4%BA%9A&callnative=1"}]}, {"day": 4, "date": "1月5日 周二", "route": "三亚湾 → 大东海 → 半山半岛帆船港 → 鹿回头 → 亚龙湾", "drive": "三亚湾→大东海 20 分 → 亚龙湾 30 分", "morning": "上午睡到自然醒再退房，中午到【大东海】吃午饭，在海边树荫下坐一会儿（不再去小东海）。", "afternoon": "14:30～16:00 顺路逛同在鹿回头半岛的【半山半岛帆船港】（免费平地游艇码头与海边栈道）；16:30 开车仅5分钟到【鹿回头风景区】乘观光车上山看日落夜景，下山后30分钟抵亚龙湾入住。", "sunset": "18:10 鹿回头山顶日落与夜景", "meals": "午：大东海周边或1号港湾城 ｜ 晚：博后村椰子鸡、糟粕醋火锅或家常菜。", "bring": "下午上鹿回头前带点小零食和水。", "rain": "大东海 1 号港湾城（大菠萝室内商场）吃饭休息；若雨大雾重能见度差，取消鹿回头直接入住亚龙湾。", "stay": "亚龙湾博后村或湾区外围（1/5～1/6，住 1 晚）", "city": "大东海 · 鹿回头", "hotelDay": 4, "scenic": [{"name": "鹿回头风景区", "day": "Day 4 (1/5)", "duration": "1.5～2 小时", "ticket": "门票免费（需提前公众号实名预约，每日限流），往返观光车约 ¥28/人。", "wheelchair": "山顶观景台平缓，上下山务必坐观光车。", "route_steps": ["山脚游客中心", "乘观光车上山(10分)", "鹿回头雕塑", "三亚湾全景日落台", "等待18:30城市亮灯", "乘车下山赴亚龙湾"], "tips": "16:30 上山最佳，一次看清白天海湾、18:10 日落和 18:30 亮灯夜景。注意山顶风大，给老人多带一件防风外套。", "lat": 18.225499, "lng": 109.502527, "miniapp": "鹿回头风景区", "parking_ids": ["luhuitou"], "intro": "三亚半岛山顶观景地标，270°俯瞰三亚湾日落与城市亮灯夜景；距半山半岛帆船港仅5分钟车程，极适合下午串联。", "booking": "门票免费但需实名领0元票，出行前在鹿回头官网或“鹿回头风景区”公众号/小程序办理并购往返观光车票（约¥28/人）；咨询 0898-88213740。"}], "parking": [{"fee": "现行收费待确认，以现场公示为准", "status": "需在高德选点核对车行入口", "id": "dadonghai", "point_ids": [27, 30], "days": [4], "spot": "大东海 / 1号港湾城（雨天）", "park": "1号港湾城地下停车场", "city": "三亚", "addr": "三亚市吉阳区榆亚大道136号1号港湾城（大菠萝）", "tip": "在高德选择地下车库入口，吃饭后再步行去沙滩；消费减免以商场当日规则为准。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B0FFFH0BX0"}], "checked": "2026-12-09", "day": "Day 4", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=1%E5%8F%B7%E6%B8%AF%E6%B9%BE%E5%9F%8E%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"}, {"id": "serenity-marina", "point_ids": [109], "days": [4], "day": "Day 4", "spot": "三亚半山半岛帆船港（顺路）", "park": "半山半岛帆船港停车场（选点确认）", "city": "三亚", "addr": "三亚市吉阳区鹿回头路16号半山半岛帆船港入口周边", "fee": "现行收费待确认，以现场公示为准", "status": "港区与西南门位置可查；车行入口待选点确认", "tip": "距鹿回头山脚仅约5分钟车程；按高德选定港区停车入口停放，步行逛码头和海边栈道后直接上鹿回头看日落。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B03830MRL7"}, {"label": "高德西南门资料", "url": "https://www.amap.com/place/B0LDTM4YPA"}], "checked": "2026-12-12", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E5%8D%8A%E5%B1%B1%E5%8D%8A%E5%B2%9B%E5%B8%86%E8%88%B9%E6%B8%AF%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "需在高德选点核对车行入口", "id": "luhuitou", "point_ids": [28], "days": [4], "spot": "鹿回头风景区", "park": "鹿回头风景区停车场", "city": "三亚", "addr": "三亚市吉阳区鹿岭路鹿回头风景区山脚游客中心外", "tip": "先在高德核对山脚停车入口，再按现场单行标志行驶。“鹿回头广场停车场”在榆亚路滨河公园，并非山脚入口，不能混用。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B03830MO5N"}, {"label": "高德地点资料", "url": "https://www.amap.com/place/B0FFHYRYIE"}], "checked": "2026-12-09", "day": "Day 4", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E9%B9%BF%E5%9B%9E%E5%A4%B4%E9%A3%8E%E6%99%AF%E5%8C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"}], "foods": [{"day": 4, "type": "美食小吃", "name": "博后村夜市与家常菜一条街", "addr": "三亚市吉阳区博后村主街", "lat": 18.234571, "lng": 109.606331, "note": "晚餐推荐：椰子鸡、糟粕醋火锅（微酸开胃）、现炒家常菜、海南清补凉，人均40-60元", "id": 29, "amap_nav_url": "https://uri.amap.com/navigation?to=109.606331%2C18.234571%2C%E5%8D%9A%E5%90%8E%E6%9D%91%E5%A4%9C%E5%B8%82%E4%B8%8E%E5%AE%B6%E5%B8%B8%E8%8F%9C%E4%B8%80%E6%9D%A1%E8%A1%97&mode=car&coordinate=gaode&callnative=1"}], "supplies": [], "rainSpots": [{"day": 4, "type": "雨天室内", "name": "大东海1号港湾城/大菠萝（雨天室内）", "addr": "三亚市吉阳区榆亚大道136号", "lat": 18.222652, "lng": 109.529103, "note": "大东海地标室内商场，下雨时吃饭喝茶避雨", "id": 30, "amap_nav_url": "https://uri.amap.com/search?keyword=1%E5%8F%B7%E6%B8%AF%E6%B9%BE%E5%9F%8E&city=%E4%B8%89%E4%BA%9A&callnative=1"}], "spots": [{"day": 4, "type": "景点", "name": "大东海旅游区", "addr": "三亚市吉阳区大东海", "lat": 18.216916, "lng": 109.521678, "note": "上午睡懒觉后到大东海吃午饭或在海边树荫下坐一会儿", "id": 27, "amap_nav_url": "https://uri.amap.com/navigation?to=109.521678%2C18.216916%2C%E5%A4%A7%E4%B8%9C%E6%B5%B7%E6%97%85%E6%B8%B8%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"}, {"id": 109, "day": 4, "type": "景点", "name": "三亚半山半岛帆船港", "addr": "三亚市吉阳区鹿回头路16号", "lat": 18.212406, "lng": 109.485532, "note": "距鹿回头景区仅约5分钟车程！免费平地欧式游艇码头与海边栈道，14:30-16:00顺路慢逛歇脚，16:30直接上鹿回头看日落夜景", "amap_nav_url": "https://uri.amap.com/navigation?to=109.485532%2C18.212406%2C%E4%B8%89%E4%BA%9A%E5%8D%8A%E5%B1%B1%E5%8D%8A%E5%B2%9B%E5%B8%86%E8%88%B9%E6%B8%AF&mode=car&coordinate=gaode&callnative=1"}, {"day": 4, "type": "景点", "name": "鹿回头风景区（山顶日落+夜景）", "addr": "三亚市吉阳区南边海路", "lat": 18.225499, "lng": 109.502527, "note": "16:30乘观光车上山，一次看三亚湾日落和亮灯夜景，不走全程山路；下山后30分钟抵亚龙湾", "id": 28, "amap_nav_url": "https://uri.amap.com/navigation?to=109.502527%2C18.225499%2C%E9%B9%BF%E5%9B%9E%E5%A4%B4%E9%A3%8E%E6%99%AF%E5%8C%BA%EF%BC%88+%E5%B1%B1%E9%A1%B6%E6%97%A5%E8%90%BD%2B%E5%A4%9C%E6%99%AF%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}]}, {"day": 5, "date": "1月6日 周三", "route": "亚龙湾(玫瑰谷可选) → 亚龙湾海滩 → 太阳湾 → 海棠湾", "drive": "亚龙湾→海棠湾约 35 分钟 (25km)", "morning": "住博后村出门5分钟即达【亚龙湾国际玫瑰谷】（1月盛花期、平地电瓶车，体力好可顺路逛1小时）；随后5～8分钟到【亚龙湾海滩】（正规停车主选中心广场沙滩停车场；仙人掌旧址未核实勿直去）。太阳湾无路边车位，确认停车场开放再去或跳过。", "afternoon": "午饭后前往海棠湾办理入住午休；傍晚可在后海村外围转转，或去林旺夜市吃小吃。", "sunset": "东海岸 · 清晨适合看海边日出", "meals": "午：博后村或亚龙湾百花谷简餐 ｜ 晚：海棠湾林旺夜市/林旺美食街。", "bring": "亚龙湾与太阳湾海边平价餐少，车上常备水果、牛奶和饮用水。", "rain": "直接去【三亚国际免税城（海棠湾）】，超大室内空间、全程空调电梯和美食城，下雨天老人逛起来最舒服。", "stay": "海棠湾林旺或免税城周边（1/6～1/7，住 1 晚）", "city": "亚龙湾 · 海棠湾", "hotelDay": 5, "scenic": [], "parking": [{"id": "rose-valley", "point_ids": [110], "days": [5], "day": "Day 5", "spot": "亚龙湾国际玫瑰谷（顺路可选）", "park": "亚龙湾国际玫瑰谷停车场（选点确认）", "city": "三亚", "addr": "三亚市吉阳区亚龙湾博后村博后北路9号景区正门外", "fee": "现行收费待确认，以现场公示为准", "status": "官方地址已核实；车行入口待选点确认", "tip": "位于博后村旁（不靠海边），距亚龙湾海滩约3公里；导航搜“亚龙湾国际玫瑰谷停车场”，勿仅搜“亚龙湾”。", "sources": [{"label": "亚龙湾度假区官网介绍", "url": "http://www.yalongbay.net/content/2023-06/27/content_614367.htm"}], "checked": "2026-12-12", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E4%BA%9A%E9%BE%99%E6%B9%BE%E5%9B%BD%E9%99%85%E7%8E%AB%E7%91%B0%E8%B0%B7%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "停车场地图点位可查", "id": "yalong", "point_ids": [36], "days": [5], "spot": "亚龙湾海滩", "park": "亚龙湾中心广场沙滩停车场", "city": "三亚", "addr": "三亚市吉阳区龙海路与亚龙湾路交叉口东100米", "lat": 18.231465, "lng": 109.645969, "tip": "作为正规停车主选；官方说滨海世界公园免费开放、提供300个车位，并未明确承诺停车免费。海滩免费不等于停车免费。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B0MB3DFSCZ"}, {"label": "亚龙湾度假区出行提醒", "url": "http://www.yalongbay.net/content/2026-02/14/content_631884.htm"}], "checked": "2026-12-09", "day": "Day 5", "nav_label": "导航停车场", "amap_nav_url": "https://uri.amap.com/navigation?to=109.645969%2C18.231465%2C%E4%BA%9A%E9%BE%99%E6%B9%BE%E4%B8%AD%E5%BF%83%E5%B9%BF%E5%9C%BA%E6%B2%99%E6%BB%A9%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}, {"fee": "你提供的免费停车线索；当前开放和免费均未核实", "status": "旧址有拆除 / 改造信息，不能保证可进入", "id": "cactus", "point_ids": [36], "days": [5], "spot": "亚龙湾仙人掌酒店旧址（免费线索）", "park": "凯莱仙人掌度假酒店旧址停车区域", "city": "三亚", "addr": "三亚市吉阳区亚龙湾国家旅游度假区，凯莱仙人掌度假酒店旧址（蝴蝶谷站附近）", "alternative": true, "nav_label": "查询旧址（先确认）", "tip": "保留线索但不作为默认停车点。出发前请酒店或亚龙湾旅游服务中心0898-88561671确认；围挡、施工或不开放就改用中心广场沙滩停车场，不进入废弃建筑。", "sources": [{"label": "酒店历史位置资料（非开放证明）", "url": "https://hotel.eztravel.com.tw/detail?CityName=sanya&CityID=43&HotelID=346766"}, {"label": "2026年11月旧址土地变更报道", "url": "https://news.qq.com/rain/a/20261112A0BMMF00"}], "checked": "2026-12-09", "day": "Day 5", "amap_nav_url": "https://uri.amap.com/search?keyword=%E5%87%AF%E8%8E%B1%E4%BB%99%E4%BA%BA%E6%8E%8C%E5%BA%A6%E5%81%87%E9%85%92%E5%BA%97&city=%E4%B8%89%E4%BA%9A&callnative=1", "search_keyword": "凯莱仙人掌度假酒店"}, {"fee": "现行收费待确认，以现场公示为准", "status": "入口 / 开放须确认", "id": "sun-bay", "point_ids": [37], "days": [5], "spot": "太阳湾公路（备选）", "park": "太阳湾停车场", "city": "三亚", "addr": "三亚市吉阳区太阳湾路，太阳湾停车场（须在高德核对当日开放入口）", "tip": "政府答复明确太阳湾路不设路边停车位，原画线位已移除；观景平台也不能当停车位。车位有限，高峰建议留车亚龙湾后打车，或直接取消，不为拍照临停。", "sources": [{"label": "吉阳区政府道路管理答复", "url": "https://jy.sanya.gov.cn/jyqsite/rdjy/202508/d356adfa643947e687fd0e4289e24cc9.shtml"}, {"label": "亚龙湾度假区出行提醒", "url": "http://www.yalongbay.net/content/2026-02/14/content_631884.htm"}], "checked": "2026-12-09", "day": "Day 5", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E5%A4%AA%E9%98%B3%E6%B9%BE%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "停车场地图点位可查", "id": "houhai", "point_ids": [38], "days": [5], "spot": "后海村外围（备选，不上蜈支洲岛）", "park": "蜈支洲岛旅游风景区生态停车场", "city": "三亚", "addr": "三亚市海棠区海棠湾镇106乡道，蜈支洲岛陆地码头 / 后海村外围", "lat": 18.270823, "lng": 109.725381, "tip": "先确认仅逛后海能否停车及开放入口；停在陆地外围步行进村，不要导航到海上的蜈支洲岛。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B0FFKKY7EV"}], "checked": "2026-12-09", "day": "Day 5", "nav_label": "导航停车场", "amap_nav_url": "https://uri.amap.com/navigation?to=109.725381%2C18.270823%2C%E8%9C%88%E6%94%AF%E6%B4%B2%E5%B2%9B%E6%97%85%E6%B8%B8%E9%A3%8E%E6%99%AF%E5%8C%BA%E7%94%9F%E6%80%81%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "需在高德选点核对车行入口", "id": "cdf", "point_ids": [41], "days": [5, 6], "spot": "三亚国际免税城（海棠湾 / 雨天）", "park": "cdf三亚国际免税城AB区地下停车场", "city": "三亚", "addr": "三亚市海棠区海棠北路118号cdf三亚国际免税城AB区B1层", "tip": "选择顾客车库入口，不要误选物流停车场。未取得官方现行免费承诺，入场先看收费牌；与迎宾路海旅免税城是两家商场。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B0H6LCFL0B"}, {"label": "高德地点资料", "url": "https://www.amap.com/place/B0MG1ZSG2A"}], "checked": "2026-12-09", "day": "Day 5 / Day 6", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=cdf%E4%B8%89%E4%BA%9A%E5%9B%BD%E9%99%85%E5%85%8D%E7%A8%8E%E5%9F%8EAB%E5%8C%BA%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"}], "foods": [{"day": 5, "type": "美食小吃", "name": "林旺夜市 & 林旺美食街", "addr": "三亚市海棠区林旺大道", "lat": 18.3084, "lng": 109.703, "note": "海棠湾平价吃饭首选：粉汤、炒粉、清补凉、家常热炒、热带水果", "id": 39, "amap_nav_url": "https://uri.amap.com/navigation?to=109.703%2C18.3084%2C%E6%9E%97%E6%97%BA%E5%A4%9C%E5%B8%82+%26+%E6%9E%97%E6%97%BA%E7%BE%8E%E9%A3%9F%E8%A1%97&mode=car&coordinate=gaode&callnative=1"}], "supplies": [{"day": 5, "type": "超市补给", "name": "海棠湾林旺农贸市场 & 周边超市", "addr": "三亚市海棠区林旺大道", "lat": 18.3095, "lng": 109.7038, "note": "海棠湾平价补给水果、零食和饮用水，价格比海边酒店便宜很多", "id": 40, "amap_nav_url": "https://uri.amap.com/navigation?to=109.7038%2C18.3095%2C%E6%B5%B7%E6%A3%A0%E6%B9%BE%E6%9E%97%E6%97%BA%E5%86%9C%E8%B4%B8%E5%B8%82%E5%9C%BA+%26+%E5%91%A8%E8%BE%B9%E8%B6%85%E5%B8%82&mode=car&coordinate=gaode&callnative=1"}], "rainSpots": [{"day": 5, "type": "雨天室内", "name": "三亚国际免税城（雨天室内首选）", "addr": "三亚市海棠区海棠北路118号", "lat": 18.3936, "lng": 109.7475, "note": "海棠湾极佳雨天备选：超大室内商业综合体、空调电梯、餐饮齐全，老人逛起来不累", "id": 41, "amap_nav_url": "https://uri.amap.com/navigation?to=109.7475%2C18.3936%2C%E4%B8%89%E4%BA%9A%E5%9B%BD%E9%99%85%E5%85%8D%E7%A8%8E%E5%9F%8E%EF%BC%88%E9%9B%A8%E5%A4%A9%E5%AE%A4%E5%86%85%E9%A6%96%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}], "spots": [{"id": 110, "day": 5, "type": "备选", "name": "亚龙湾国际玫瑰谷（顺路可选）", "addr": "三亚市吉阳区亚龙湾博后村博后北路9号", "lat": 18.240413, "lng": 109.614742, "note": "紧邻博后村住宿区、距亚龙湾海滩仅5-8分钟；1月正值冬季玫瑰盛花期，平地花海配电瓶车，无需预约，长辈赏花拍照省力", "amap_nav_url": "https://uri.amap.com/navigation?to=109.614742%2C18.240413%2C%E4%BA%9A%E9%BE%99%E6%B9%BE%E5%9B%BD%E9%99%85%E7%8E%AB%E7%91%B0%E8%B0%B7&mode=car&coordinate=gaode&callnative=1"}, {"day": 5, "type": "景点", "name": "亚龙湾海滩", "addr": "三亚市吉阳区亚龙湾", "lat": 18.222528, "lng": 109.628129, "note": "上午海边散步停留1-2小时，沙质细腻平坦", "id": 36, "amap_nav_url": "https://uri.amap.com/navigation?to=109.628129%2C18.222528%2C%E4%BA%9A%E9%BE%99%E6%B9%BE%E6%B5%B7%E6%BB%A9&mode=car&coordinate=gaode&callnative=1"}, {"day": 5, "type": "备选", "name": "太阳湾公路", "addr": "三亚市吉阳区太阳湾路", "lat": 18.212234, "lng": 109.613065, "note": "体力允许再顺路看海，停车以现场管理为准", "id": 37, "amap_nav_url": "https://uri.amap.com/navigation?to=109.613065%2C18.212234%2C%E5%A4%AA%E9%98%B3%E6%B9%BE%E5%85%AC%E8%B7%AF&mode=car&coordinate=gaode&callnative=1"}, {"day": 5, "type": "备选", "name": "后海村外围", "addr": "三亚市海棠区滕海社区", "lat": 18.27298, "lng": 109.729751, "note": "下午短暂停留，不建议住村里", "id": 38, "amap_nav_url": "https://uri.amap.com/navigation?to=109.729751%2C18.27298%2C%E5%90%8E%E6%B5%B7%E6%9D%91%E5%A4%96%E5%9B%B4&mode=car&coordinate=gaode&callnative=1"}]}, {"day": 6, "date": "1月7日 周四", "route": "海棠湾 → 陵水清水湾", "drive": "海棠湾→清水湾约 50 分钟 (35km)", "morning": "上午在海棠湾酒店睡到自然醒，或去免税城补逛。", "afternoon": "午后开车前往陵水清水湾；先在【英州农贸市场/雅都荟商超】做第 2 次主力补给，下午逛【清水湾沙滩】与自由灯塔外围。", "sunset": "东海岸 · 傍晚晚霞与次日日出", "meals": "午：海棠湾免税城美食城或林旺 ｜ 晚：陵水英州镇家常菜/农贸市场小吃。", "bring": "在英州补齐中段饮用水、常温奶与新鲜热带水果。", "rain": "清水湾雅都荟商业街室内吃饭喝茶 + 酒店休整。", "stay": "清水湾雅都荟 / 英州（1/7～1/8，住1晚）", "city": "海棠湾 · 清水湾", "hotelDay": 6, "scenic": [], "parking": [{"fee": "现行收费待确认，以现场公示为准", "status": "需在高德选点核对车行入口", "id": "cdf", "point_ids": [41], "days": [5, 6], "spot": "三亚国际免税城（海棠湾 / 雨天）", "park": "cdf三亚国际免税城AB区地下停车场", "city": "三亚", "addr": "三亚市海棠区海棠北路118号cdf三亚国际免税城AB区B1层", "tip": "选择顾客车库入口，不要误选物流停车场。未取得官方现行免费承诺，入场先看收费牌；与迎宾路海旅免税城是两家商场。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B0H6LCFL0B"}, {"label": "高德地点资料", "url": "https://www.amap.com/place/B0MG1ZSG2A"}], "checked": "2026-12-09", "day": "Day 5 / Day 6", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=cdf%E4%B8%89%E4%BA%9A%E5%9B%BD%E9%99%85%E5%85%8D%E7%A8%8E%E5%9F%8EAB%E5%8C%BA%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "需在高德选点核对车行入口", "id": "haitang-square", "point_ids": [], "days": [6], "spot": "海棠湾海边（可选）", "park": "海棠湾广场北侧停车场", "city": "三亚", "addr": "三亚市海棠区海棠湾广场北侧，海岸大道 / 海棠南路附近", "tip": "核对北侧停车场入口后再导航；海边只散步不下水，不把海边道路当免费停车位。", "sources": [{"label": "停车场位置资料", "url": "https://ditu.city8.com/sy/transport/81ftqd6c6wvwb2313c_address?map"}], "checked": "2026-12-09", "day": "Day 6", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%B5%B7%E6%A3%A0%E6%B9%BE%E5%B9%BF%E5%9C%BA%E5%8C%97%E4%BE%A7%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "项目位置可查；入口 / 开放须确认", "id": "qingshui", "point_ids": [47], "days": [6], "spot": "清水湾海滩 / 自由灯塔外围", "park": "清水湾游艇码头停车场", "city": "陵水", "addr": "陵水黎族自治县清水湾大道，清水湾旅游度假区A09-2A区游艇码头", "tip": "政府有停车场改造规划资料，但不能据此保证当前免费开放。选好实际入口后按步行导航评估到海滩的距离；灯塔堤坝远且可能限流，老人可只看外围。", "sources": [{"label": "陵水县政府停车场项目公示", "url": "https://lingshui.hainan.gov.cn/xxgk_57512/0400/202502/t20250205_3811401.html"}], "checked": "2026-12-09", "day": "Day 6", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%B8%85%E6%B0%B4%E6%B9%BE%E6%B8%B8%E8%89%87%E7%A0%81%E5%A4%B4%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E9%99%B5%E6%B0%B4&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "需在高德选点核对车行入口", "id": "yaduhui", "point_ids": [], "days": [6], "spot": "清水湾雅都荟（雨天 / 用餐）", "park": "清水湾雅都荟商业街停车场", "city": "陵水", "addr": "陵水黎族自治县清水湾大道雅都荟商业街（岭海酒店所在商业区）", "tip": "这是商业街停车点，不是自由灯塔旁停车场；前往灯塔需重新评估车程和步行距离。", "sources": [{"label": "同址岭海酒店资料", "url": "https://hotels.ctrip.com/hotels/detail/?hotelId=129926205&checkIn=2027-01-07&checkOut=2027-01-08"}], "checked": "2026-12-09", "day": "Day 6", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%B8%85%E6%B0%B4%E6%B9%BE%E9%9B%85%E9%83%BD%E8%8D%9F%E5%95%86%E4%B8%9A%E8%A1%97%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E9%99%B5%E6%B0%B4&callnative=1"}], "foods": [{"day": 6, "type": "美食小吃", "name": "英州农贸市场周边小吃", "addr": "陵水黎族自治县英州镇英海大道", "lat": 18.4228, "lng": 109.8588, "note": "推荐：陵水酸粉、椰子饭、本地白切鸭/家常菜，以及农贸市场现买新鲜热带水果", "id": 48, "amap_nav_url": "https://uri.amap.com/navigation?to=109.8588%2C18.4228%2C%E8%8B%B1%E5%B7%9E%E5%86%9C%E8%B4%B8%E5%B8%82%E5%9C%BA%E5%91%A8%E8%BE%B9%E5%B0%8F%E5%90%83&mode=car&coordinate=gaode&callnative=1"}], "supplies": [{"day": 6, "type": "超市补给", "name": "【主力补给2】陵水英州农贸市场 & 雅都荟商超", "addr": "陵水黎族自治县英州镇英海大道/清水湾大道", "lat": 18.4232, "lng": 109.8595, "note": "中段主力补给：镇区好停车，热带水果新鲜便宜，补充饮用水、牛奶和香水湾路上零食", "id": 49, "amap_nav_url": "https://uri.amap.com/navigation?to=109.8595%2C18.4232%2C%E3%80%90%E4%B8%BB%E5%8A%9B%E8%A1%A5%E7%BB%992%E3%80%91%E9%99%B5%E6%B0%B4%E8%8B%B1%E5%B7%9E%E5%86%9C%E8%B4%B8%E5%B8%82%E5%9C%BA+%26+%E9%9B%85%E9%83%BD%E8%8D%9F%E5%95%86%E8%B6%85&mode=car&coordinate=gaode&callnative=1"}], "rainSpots": [], "spots": [{"day": 6, "type": "景点", "name": "陵水清水湾 & 自由灯塔", "addr": "陵水黎族自治县英州镇清水湾", "lat": 18.390129, "lng": 109.881973, "note": "沙滩平缓适合老人散步，傍晚看晚霞、次日清晨看日出；灯塔外围视现场管理参观", "id": 47, "amap_nav_url": "https://uri.amap.com/navigation?to=109.881973%2C18.390129%2C%E9%99%B5%E6%B0%B4%E6%B8%85%E6%B0%B4%E6%B9%BE+%26+%E8%87%AA%E7%94%B1%E7%81%AF%E5%A1%94&mode=car&coordinate=gaode&callnative=1"}]}, {"day": 7, "date": "1月8日 周五", "route": "清水湾退房 → 海南疍家博物馆 & 新村港 → 香水湾入住", "drive": "清水湾至疍家博物馆约8～14公里，留15～30分钟；新村至香水湾约30公里，留35～50分钟", "morning": "清水湾退房，带好背包和预约凭证。上午游海南疍家博物馆（约1～1.5小时），顺路看新村港渔排，在镇上吃陵水酸粉。", "afternoon": "午饭后直接北上香水湾，到所订酒店停车、入住和午休。傍晚可从酒店附近的开放入口散步，不必专程去11号沙滩。", "sunset": "香水湾 · 酒店附近看晚霞，或次晨再看海", "meals": "午：新村镇陵水酸粉或码头家常菜 ｜ 晚：香水湾酒店附近的家常菜。", "bring": "每人一个背包，身份证、常用药和水杯随身带。到香水湾先问所订酒店的车位及海滩步行入口。", "rain": "保留室内博物馆，取消渔港和海边步行；午饭后照常前往香水湾酒店休息。", "stay": "香水湾（1/8～1/9，住1晚）", "city": "新村港 · 香水湾", "hotelDay": 7, "scenic": [{"name": "海南疍家博物馆 & 新村港（顺路串联）", "day": "Day 7 (1/8 周五)", "duration": "2～2.5 小时", "intro": "全国首座以疍家文化为主题的综合博物馆（外形似“疍家帽”），紧邻新村港实景渔排，人文展馆+港湾实景+陵水酸粉无缝衔接。", "booking": "免费参观但须实名预约！在“海南疍家博物馆”微信公众号底部菜单/小程序预约，凭二维码或身份证入馆（周一闭馆，Day 7周五正常开放）；咨询 0898-83363118。", "ticket": "博物馆免费（实名预约）；新村港/镇区免费开放。", "wheelchair": "全馆室内恒温、主展区集中在1～2层，步行距离短，老人极舒适，雨天完全不受影响。", "route_steps": ["停馆区停车场", "刷身份证/预约码入馆", "逛疍家历史与民俗主展厅", "出馆顺路看新村港渔排", "镇上吃免辣陵水酸粉"], "tips": "先看博物馆再看新村港渔排，老人对疍家水上生活更有共鸣；馆内空调凉，随身带件薄外套。", "lat": 18.417224, "lng": 109.979375, "miniapp": "海南疍家博物馆", "parking_ids": ["tanka-museum", "xincun"]}], "parking": [{"id": "tanka-museum", "point_ids": [111], "days": [7], "day": "Day 7", "spot": "海南疍家博物馆（顺路核心）", "park": "海南疍家博物馆停车场（选点确认）", "city": "陵水", "addr": "陵水黎族自治县新村镇疏港大道海南疍家博物馆院区/周边", "fee": "现行收费待确认，以现场公示为准", "status": "馆址高德点位可查；车行入口待选点确认", "tip": "紧邻新村港（距南湾猴岛生态停车场亦很近），先在高德确认馆区停车入口，参观完顺路吃陵水酸粉。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B0J1BUPSZA"}, {"label": "博物馆官网", "url": "https://www.tankamuseum.com/"}], "checked": "2026-12-12", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%B5%B7%E5%8D%97%E7%96%8D%E5%AE%B6%E5%8D%9A%E7%89%A9%E9%A6%86%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E9%99%B5%E6%B0%B4&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "停车场地图点位可查", "id": "xincun", "point_ids": [55, 56], "days": [7], "spot": "新村港 / 新村镇", "park": "南湾猴岛生态旅游区生态停车场", "city": "陵水", "addr": "陵水黎族自治县新村镇望海大道1号，南湾猴岛生态旅游区陆地入口", "lat": 18.410301, "lng": 109.971295, "tip": "仅逛新村港、不上猴岛，先问停车场是否接待仅停车车辆；停车后步行游港，勿占渔港作业区。春节临时停车安排不能套用到1月8日。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B0329001GU"}], "checked": "2026-12-09", "day": "Day 7", "nav_label": "导航停车场", "amap_nav_url": "https://uri.amap.com/navigation?to=109.971295%2C18.410301%2C%E5%8D%97%E6%B9%BE%E7%8C%B4%E5%B2%9B%E7%94%9F%E6%80%81%E6%97%85%E6%B8%B8%E5%8C%BA%E7%94%9F%E6%80%81%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "第三方导航线索，入口 / 开放待确认", "id": "xiangshui", "point_ids": [121], "days": [7, 8], "spot": "香水湾海滩（公共停车线索）", "park": "香水湾11号沙滩停车场", "city": "陵水", "addr": "陵水黎族自治县香水湾北段11号沙滩入口附近（具体车行入口待确认）", "tip": "11号沙滩是第三方停车线索，不是度假区标记所在车位。先在高德核对入口；未开放、车满或步行太远就跳过，不在弯道停车。", "sources": [{"label": "第三方滨海公路停车指引", "url": "https://chinagotrip.com/destinations/hainan/lingshui/attractions/xiangshui-bay-coastal-road"}], "checked": "2026-12-09", "day": "Day 7 / Day 8", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E9%A6%99%E6%B0%B4%E6%B9%BE11%E5%8F%B7%E6%B2%99%E6%BB%A9%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E9%99%B5%E6%B0%B4&callnative=1"}, {"fee": "官网明确：仅住店客人免费；非住客需先获准并询价", "status": "酒店官网停车政策", "id": "xiangshui-hotel", "point_ids": [121], "days": [7, 8], "spot": "香水湾停车备选（有条件免费）", "park": "海南香水湾假日酒店室外停车场", "city": "陵水", "addr": "陵水黎族自治县香水湾大道1号", "alternative": true, "tip": "只有入住香水湾假日酒店才适用其住客免费政策；住其他酒店先问自己酒店的车位和收费，不要直接开进假日酒店。", "sources": [{"label": "IHG酒店官网停车说明", "url": "https://www.ihg.com.cn/holidayinn/hotels/cn/zh/lingshui/lqshx/hoteldetail/directions"}], "checked": "2026-12-09", "day": "Day 7 / Day 8", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%B5%B7%E5%8D%97%E9%A6%99%E6%B0%B4%E6%B9%BE%E5%81%87%E6%97%A5%E9%85%92%E5%BA%97%E5%AE%A4%E5%A4%96%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E9%99%B5%E6%B0%B4&callnative=1"}], "foods": [{"day": 7, "type": "美食小吃", "name": "新村镇陵水酸粉 & 码头海鲜家常菜", "addr": "陵水黎族自治县新村镇解放路/码头一带", "lat": 18.4185, "lng": 109.9785, "note": "必吃正宗陵水酸粉（可嘱咐老板少辣/免辣），午饭可在码头边选明码标价小馆吃白灼虾、清蒸鱼", "id": 56, "amap_nav_url": "https://uri.amap.com/navigation?to=109.9785%2C18.4185%2C%E6%96%B0%E6%9D%91%E9%95%87%E9%99%B5%E6%B0%B4%E9%85%B8%E7%B2%89+%26+%E7%A0%81%E5%A4%B4%E6%B5%B7%E9%B2%9C%E5%AE%B6%E5%B8%B8%E8%8F%9C&mode=car&coordinate=gaode&callnative=1"}], "supplies": [], "rainSpots": [], "spots": [{"id": 111, "day": 7, "type": "景点", "name": "海南疍家博物馆（免费全室内）", "addr": "陵水黎族自治县新村镇疏港大道", "lat": 18.417224, "lng": 109.979375, "note": "紧邻新村港！全国首座疍家主题综合博物馆，全室内恒温好走，雨天亦极佳；免费但需在“海南疍家博物馆”公众号实名预约（周一闭馆，Day 7周五开放）", "amap_nav_url": "https://uri.amap.com/navigation?to=109.979375%2C18.417224%2C%E6%B5%B7%E5%8D%97%E7%96%8D%E5%AE%B6%E5%8D%9A%E7%89%A9%E9%A6%86&mode=car&coordinate=gaode&callnative=1"}, {"day": 7, "type": "景点", "name": "陵水新村港/新村镇", "addr": "陵水黎族自治县新村镇疏港大道", "lat": 18.416376, "lng": 109.979899, "note": "距海南疍家博物馆仅几百米，参观完博物馆顺路看渔排港湾、吃陵水酸粉，不赶南湾猴岛", "id": 55, "amap_nav_url": "https://uri.amap.com/navigation?to=109.979899%2C18.416376%2C%E9%99%B5%E6%B0%B4%E6%96%B0%E6%9D%91%E6%B8%AF%2F%E6%96%B0%E6%9D%91%E9%95%87&mode=car&coordinate=gaode&callnative=1"}, {"id": 121, "day": 7, "type": "景点", "name": "香水湾旅游度假区（1/8 住宿片区）", "addr": "陵水黎族自治县光坡镇香水湾B区N-20号", "lat": 18.535436, "lng": 110.111783, "note": "这里是度假区参考点，不是酒店或沙滩停车入口。入住请导航到所订酒店，问前台最近的开放海滩入口；下午或次晨步行看海即可。", "amap_nav_url": "https://www.amap.com/place/B0IKVRI25R"}]}, {"day": 8, "date": "1月9日 周六", "route": "香水湾晨景、退房 → 日月湾可选 → 石梅湾九里", "drive": "香水湾度假区经日月湾海门至石梅湾九里约28公里，留35～50分钟，不含停留", "morning": "可在香水湾住处附近看晨光，早餐后退房北上。日月湾海门可短停；若选择分界洲岛则替换日月湾，下岛直接去石梅湾。", "afternoon": "中午在九里吃饭，入住石梅湾原地午休；傍晚可逛海边或凤凰九里书屋，今天不去兴隆。", "sunset": "石梅湾 · 海边散步看晚霞", "meals": "午：石梅湾九里简餐（若上岛则岛上简餐） ｜ 晚：九里商业街家常菜或后安粉。", "bring": "沿海短停前备水；若前面已去西岛，不再安排上岛。路程以当天实际酒店和停车入口为准，停车另算。", "rain": "风大或下雨直接去石梅湾，选择凤凰九里书屋或酒店休息，不赶海边。", "stay": "石梅湾外围 / 九里社区（1/9～1/11，连住2晚）", "city": "香水湾 · 石梅湾", "hotelDay": 8, "scenic": [], "parking": [{"fee": "现行收费待确认，以现场公示为准", "status": "第三方导航线索，入口 / 开放待确认", "id": "xiangshui", "point_ids": [121], "days": [7, 8], "spot": "香水湾海滩（公共停车线索）", "park": "香水湾11号沙滩停车场", "city": "陵水", "addr": "陵水黎族自治县香水湾北段11号沙滩入口附近（具体车行入口待确认）", "tip": "11号沙滩是第三方停车线索，不是度假区标记所在车位。先在高德核对入口；未开放、车满或步行太远就跳过，不在弯道停车。", "sources": [{"label": "第三方滨海公路停车指引", "url": "https://chinagotrip.com/destinations/hainan/lingshui/attractions/xiangshui-bay-coastal-road"}], "checked": "2026-12-09", "day": "Day 7 / Day 8", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E9%A6%99%E6%B0%B4%E6%B9%BE11%E5%8F%B7%E6%B2%99%E6%BB%A9%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E9%99%B5%E6%B0%B4&callnative=1"}, {"fee": "官网明确：仅住店客人免费；非住客需先获准并询价", "status": "酒店官网停车政策", "id": "xiangshui-hotel", "point_ids": [121], "days": [7, 8], "spot": "香水湾停车备选（有条件免费）", "park": "海南香水湾假日酒店室外停车场", "city": "陵水", "addr": "陵水黎族自治县香水湾大道1号", "alternative": true, "tip": "只有入住香水湾假日酒店才适用其住客免费政策；住其他酒店先问自己酒店的车位和收费，不要直接开进假日酒店。", "sources": [{"label": "IHG酒店官网停车说明", "url": "https://www.ihg.com.cn/holidayinn/hotels/cn/zh/lingshui/lqshx/hoteldetail/directions"}], "checked": "2026-12-09", "day": "Day 7 / Day 8", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%B5%B7%E5%8D%97%E9%A6%99%E6%B0%B4%E6%B9%BE%E5%81%87%E6%97%A5%E9%85%92%E5%BA%97%E5%AE%A4%E5%A4%96%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E9%99%B5%E6%B0%B4&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "停车场地图点位可查", "id": "boundary-island", "point_ids": [61], "days": [8], "spot": "分界洲岛（备选）", "park": "分界洲岛景区1号停车场", "city": "陵水", "addr": "陵水黎族自治县东线高速公路牛岭出口，分界洲岛陆地码头附近", "lat": 18.587472, "lng": 110.179626, "tip": "车留在陆地停车场，再步行到码头；不要把海岛或岛上游客中心作为自驾目的地。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B0FFFINUVB"}], "checked": "2026-12-09", "day": "Day 8", "nav_label": "导航停车场", "amap_nav_url": "https://uri.amap.com/navigation?to=110.179626%2C18.587472%2C%E5%88%86%E7%95%8C%E6%B4%B2%E5%B2%9B%E6%99%AF%E5%8C%BA1%E5%8F%B7%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}, {"id": "riyue-bay", "point_ids": [112], "days": [8], "day": "Day 8", "spot": "日月湾椰林海滨公路（顺路观景）", "park": "日月湾海门游览区停车点", "city": "万宁", "addr": "万宁市日月湾海门游览区西南角", "lat": 18.626382, "lng": 110.215398, "fee": "现行收费待确认，以现场公示为准", "status": "停车场地图点位可查", "tip": "顺路短停看椰林海浪请停正规停车点，严禁在沿海公路弯道或行车道临时停车拍照。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B0H1HSSJ3E"}], "checked": "2026-12-12", "nav_label": "导航停车场", "amap_nav_url": "https://uri.amap.com/navigation?to=110.215398%2C18.626382%2C%E6%97%A5%E6%9C%88%E6%B9%BE%E6%B5%B7%E9%97%A8%E6%B8%B8%E8%A7%88%E5%8C%BA%E5%81%9C%E8%BD%A6%E7%82%B9&mode=car&coordinate=gaode&callnative=1"}, {"fee": "公告转述：20分钟内免费；首小时¥10，其后¥5/小时，24小时封顶¥80", "status": "2026-11-20起调价报道，仍须核对现场价", "id": "shimei", "point_ids": [70, 71, 72], "days": [8, 9], "spot": "石梅湾海滩 / 凤凰九里书屋 / 九里商业街", "park": "石梅湾文化海湾停车场", "city": "万宁", "addr": "万宁市石梅湾旅游度假区滨海路文化海湾停车场", "tip": "不是原来的“¥5～10/次”。商业街和海边书屋不一定靠同一入口，按实际步行导航选车位，不承诺步行3分钟。", "sources": [{"label": "2026年10月停车调价公告转述", "url": "https://feng.ifeng.com/c/8xTnlMfGngl"}, {"label": "海南旅文厅文化海湾开放报道", "url": "https://lwt.hainan.gov.cn/ywdt/sxkx/202606/t20260627_4100576.html"}], "checked": "2026-12-09", "day": "Day 8 / Day 9", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E7%9F%B3%E6%A2%85%E6%B9%BE%E6%96%87%E5%8C%96%E6%B5%B7%E6%B9%BE%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%87%E5%AE%81&callnative=1"}], "foods": [{"day": 8, "type": "美食小吃", "name": "石梅湾九里商业街（海南家常菜/后安粉）", "addr": "万宁市礼纪镇华润石梅湾九里商业街", "lat": 18.6736, "lng": 110.2898, "note": "周边停车方便，有后安粉（万宁特色，胡椒猪骨汤米粉，暖胃不辣）、清补凉及家常炒菜", "id": 71, "amap_nav_url": "https://uri.amap.com/navigation?to=110.2898%2C18.6736%2C%E7%9F%B3%E6%A2%85%E6%B9%BE%E4%B9%9D%E9%87%8C%E5%95%86%E4%B8%9A%E8%A1%97%EF%BC%88%E6%B5%B7%E5%8D%97%E5%AE%B6%E5%B8%B8%E8%8F%9C%2F%E5%90%8E%E5%AE%89%E7%B2%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}], "supplies": [], "rainSpots": [{"day": 8, "type": "雨天室内", "name": "石梅湾凤凰九里书屋（雨天室内备选）", "addr": "万宁市礼纪镇石梅湾海边", "lat": 18.6712, "lng": 110.2818, "note": "海南最美海边书屋，下雨天带老人在室内喝茶看书听海浪非常惬意", "id": 72, "amap_nav_url": "https://uri.amap.com/navigation?to=110.2818%2C18.6712%2C%E7%9F%B3%E6%A2%85%E6%B9%BE%E5%87%A4%E5%87%B0%E4%B9%9D%E9%87%8C%E4%B9%A6%E5%B1%8B%EF%BC%88%E9%9B%A8%E5%A4%A9%E5%AE%A4%E5%86%85%E5%A4%87%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}], "spots": [{"id": 121, "day": 7, "type": "景点", "name": "香水湾旅游度假区（1/8 住宿片区）", "addr": "陵水黎族自治县光坡镇香水湾B区N-20号", "lat": 18.535436, "lng": 110.111783, "note": "这里是度假区参考点，不是酒店或沙滩停车入口。入住请导航到所订酒店，问前台最近的开放海滩入口；下午或次晨步行看海即可。", "amap_nav_url": "https://www.amap.com/place/B0IKVRI25R"}, {"day": 8, "type": "备选", "name": "分界洲岛游客中心", "addr": "陵水黎族自治县东线高速牛岭出口，分界洲岛陆地码头1号停车场", "lat": 18.587472, "lng": 110.179626, "note": "从香水湾退房后，若此前未上岛、当天开航且长辈适合乘船，可用分界洲岛替换日月湾；下岛直接去石梅湾。", "id": 61, "amap_nav_url": "https://uri.amap.com/navigation?to=110.179626%2C18.587472%2C%E5%88%86%E7%95%8C%E6%B4%B2%E5%B2%9B%E6%99%AF%E5%8C%BA1%E5%8F%B7%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}, {"id": 112, "day": 8, "type": "景点", "name": "日月湾椰林海滨公路（顺路观景）", "addr": "万宁市礼纪镇日月湾海门游览区", "lat": 18.626002, "lng": 110.215086, "note": "香水湾去石梅湾途中可绕到海门看椰林海浪，正规停车后短停15～20分钟；不必下车，累了直接去酒店。", "amap_nav_url": "https://uri.amap.com/navigation?to=110.215086%2C18.626002%2C%E6%97%A5%E6%9C%88%E6%B9%BE%E6%B5%B7%E9%97%A8%E6%B8%B8%E8%A7%88%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"}, {"day": 8, "type": "景点", "name": "石梅湾海滩（清晨看日出）", "addr": "万宁市礼纪镇石梅湾", "lat": 18.670349, "lng": 110.266305, "note": "石梅湾连住两晚，下午可从住处散步看海；清晨有精神再看日出。", "id": 70, "amap_nav_url": "https://uri.amap.com/navigation?to=110.266305%2C18.670349%2C%E7%9F%B3%E6%A2%85%E6%B9%BE%E6%B5%B7%E6%BB%A9%EF%BC%88%E6%B8%85%E6%99%A8%E7%9C%8B%E6%97%A5%E5%87%BA%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}]}, {"day": 9, "date": "1月10日 周日", "route": "石梅湾 → 兴隆植物园 / 巴厘村 → 兴隆午饭 → 回石梅湾", "drive": "九里至兴隆镇中心约15公里，至植物园约17公里；单程留20～35分钟", "morning": "不退房，轻装去兴隆热带植物园；偏爱侨乡文化可改游附近的巴厘村，两者择一为主。", "afternoon": "镇上吃南洋小吃或喝归侨老爸茶后回石梅湾午休，不为牧场、灯塔再出车。", "sunset": "石梅湾 · 在住处附近散步", "meals": "午：兴隆南洋风味老店 / 归侨老爸茶 ｜ 晚：石梅湾九里商业街。", "bring": "带点小点心和温水进植物园即可。", "rain": "兴隆可改喝老爸茶；不想出车就在凤凰九里书屋看海。", "stay": "石梅湾原酒店（第2晚）", "city": "兴隆 · 石梅湾", "hotelDay": 8, "scenic": [{"name": "兴隆热带植物园", "day": "Day 9 (1/10)", "duration": "2～3 小时", "ticket": "成人约 ¥50，观光车约 ¥20；65岁以上公办优惠以现场为准。", "wheelchair": "园内绿荫多、道路基本平缓，雨后红土微滑注意防滑。", "route_steps": ["正门入园", "乘观光车环线", "奇花异草/见血封喉", "咖啡与可可种植区", "品饮区免费喝咖啡可可", "出园赴石梅湾"], "tips": "非常受老人欢迎的轻松景区！一路树荫遮阳不晒，终点还能免费品尝兴隆咖啡、可可和香兰茶。", "lat": 18.733095, "lng": 110.196438, "miniapp": "兴隆热带植物园", "parking_ids": ["xinglong"], "intro": "集中展示热带经济作物、香料、可可与咖啡的科普园林，绿荫充足；同在兴隆镇仅5分钟车程处还有归侨风情的兴隆巴厘村。", "booking": "购票前往即可，旺日建议提前线上预订；可在兴隆热带植物园官网（xlrdzwy.com）“预订服务”或主流平台购票，咨询 0898-62554410。"}], "parking": [{"id": "bali-village", "point_ids": [113], "days": [9], "day": "Day 9", "spot": "兴隆巴厘村（顺路可选）", "park": "兴隆巴厘村景区停车场（选点确认）", "city": "万宁", "addr": "万宁市兴隆华侨农场工业大道合口旅游区1号景区入口外", "fee": "现行收费待确认，以现场公示为准（攻略曾提及约¥5/次）", "status": "景区高德点位可查；车行入口待选点确认", "tip": "距兴隆镇老爸茶和热带植物园仅约5分钟车程，按高德确认景区入口停车场停放。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B076A0030S"}], "checked": "2026-12-12", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E5%B7%B4%E5%8E%98%E6%9D%91%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%87%E5%AE%81&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "停车场地图点位可查", "id": "xinglong", "point_ids": [69], "days": [9], "spot": "兴隆热带植物园", "park": "兴隆热带植物园停车场", "city": "万宁", "addr": "万宁市兴隆镇兴隆热带植物园入口停车区", "lat": 18.732825, "lng": 110.199322, "tip": "导航到停车场而不是植物园内部；未查到长期免费停车承诺，勿把免费咖啡品尝当成停车免费。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B076A0LQI8"}], "checked": "2026-12-09", "day": "Day 9", "nav_label": "导航停车场", "amap_nav_url": "https://uri.amap.com/navigation?to=110.199322%2C18.732825%2C%E5%85%B4%E9%9A%86%E7%83%AD%E5%B8%A6%E6%A4%8D%E7%89%A9%E5%9B%AD%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}, {"fee": "公告转述：20分钟内免费；首小时¥10，其后¥5/小时，24小时封顶¥80", "status": "2026-11-20起调价报道，仍须核对现场价", "id": "shimei", "point_ids": [70, 71, 72], "days": [8, 9], "spot": "石梅湾海滩 / 凤凰九里书屋 / 九里商业街", "park": "石梅湾文化海湾停车场", "city": "万宁", "addr": "万宁市石梅湾旅游度假区滨海路文化海湾停车场", "tip": "不是原来的“¥5～10/次”。商业街和海边书屋不一定靠同一入口，按实际步行导航选车位，不承诺步行3分钟。", "sources": [{"label": "2026年10月停车调价公告转述", "url": "https://feng.ifeng.com/c/8xTnlMfGngl"}, {"label": "海南旅文厅文化海湾开放报道", "url": "https://lwt.hainan.gov.cn/ywdt/sxkx/202606/t20260627_4100576.html"}], "checked": "2026-12-09", "day": "Day 8 / Day 9", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E7%9F%B3%E6%A2%85%E6%B9%BE%E6%96%87%E5%8C%96%E6%B5%B7%E6%B9%BE%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%87%E5%AE%81&callnative=1"}], "foods": [{"day": 9, "type": "美食小吃", "name": "兴隆南洋风味（老店）", "addr": "万宁市兴隆生中路32号", "lat": 18.74837, "lng": 110.20598, "note": "从石梅湾凤凰九里书屋到兴隆镇中心（南洋风味老店一带）单程约15公里。游兴隆当天在镇上吃午饭，下午回石梅湾。", "id": 62, "amap_nav_url": "https://uri.amap.com/navigation?to=110.20598%2C18.74837%2C%E5%85%B4%E9%9A%86%E5%8D%97%E6%B4%8B%E9%A3%8E%E5%91%B3%EF%BC%88%E8%80%81%E5%BA%97%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 9, "type": "美食小吃", "name": "兴隆归侨老爸茶餐厅（雨天绝佳去处）", "addr": "万宁市兴隆工业大道（归侨酒店楼下）", "lat": 18.74595, "lng": 110.21358, "note": "从凤凰九里书屋驾车约14公里；放在植物园或巴厘村之后，午饭或喝茶后回石梅湾，不必另跑一趟。", "id": 63, "amap_nav_url": "https://uri.amap.com/navigation?to=110.21358%2C18.74595%2C%E5%85%B4%E9%9A%86%E5%BD%92%E4%BE%A8%E8%80%81%E7%88%B8%E8%8C%B6%E9%A4%90%E5%8E%85%EF%BC%88%E9%9B%A8%E5%A4%A9%E7%BB%9D%E4%BD%B3%E5%8E%BB%E5%A4%84%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 8, "type": "美食小吃", "name": "石梅湾九里商业街（海南家常菜/后安粉）", "addr": "万宁市礼纪镇华润石梅湾九里商业街", "lat": 18.6736, "lng": 110.2898, "note": "周边停车方便，有后安粉（万宁特色，胡椒猪骨汤米粉，暖胃不辣）、清补凉及家常炒菜", "id": 71, "amap_nav_url": "https://uri.amap.com/navigation?to=110.2898%2C18.6736%2C%E7%9F%B3%E6%A2%85%E6%B9%BE%E4%B9%9D%E9%87%8C%E5%95%86%E4%B8%9A%E8%A1%97%EF%BC%88%E6%B5%B7%E5%8D%97%E5%AE%B6%E5%B8%B8%E8%8F%9C%2F%E5%90%8E%E5%AE%89%E7%B2%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}], "supplies": [{"day": 9, "type": "超市补给", "name": "万宁兴隆镇中心超市/农贸市场", "addr": "万宁市兴隆镇兴生中路一带", "lat": 18.749, "lng": 110.2075, "note": "可补给日常饮水、牛奶，顺便买当地正宗兴隆咖啡粉和胡椒粉", "id": 64, "amap_nav_url": "https://uri.amap.com/navigation?to=110.2075%2C18.749%2C%E4%B8%87%E5%AE%81%E5%85%B4%E9%9A%86%E9%95%87%E4%B8%AD%E5%BF%83%E8%B6%85%E5%B8%82%2F%E5%86%9C%E8%B4%B8%E5%B8%82%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}], "rainSpots": [{"day": 8, "type": "雨天室内", "name": "石梅湾凤凰九里书屋（雨天室内备选）", "addr": "万宁市礼纪镇石梅湾海边", "lat": 18.6712, "lng": 110.2818, "note": "海南最美海边书屋，下雨天带老人在室内喝茶看书听海浪非常惬意", "id": 72, "amap_nav_url": "https://uri.amap.com/navigation?to=110.2818%2C18.6712%2C%E7%9F%B3%E6%A2%85%E6%B9%BE%E5%87%A4%E5%87%B0%E4%B9%9D%E9%87%8C%E4%B9%A6%E5%B1%8B%EF%BC%88%E9%9B%A8%E5%A4%A9%E5%AE%A4%E5%86%85%E5%A4%87%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}], "spots": [{"day": 9, "type": "景点", "name": "兴隆热带植物园", "addr": "万宁市兴隆华侨旅游经济区", "lat": 18.733095, "lng": 110.196438, "note": "从石梅湾凤凰九里书屋到植物园停车场单程约17公里，按20～35分钟安排，停车另算。可乘观光车；与巴厘村择一为主。", "id": 69, "amap_nav_url": "https://uri.amap.com/navigation?to=110.196438%2C18.733095%2C%E5%85%B4%E9%9A%86%E7%83%AD%E5%B8%A6%E6%A4%8D%E7%89%A9%E5%9B%AD&mode=car&coordinate=gaode&callnative=1"}, {"id": 113, "day": 9, "type": "备选", "name": "兴隆巴厘村（归侨南洋风情）", "addr": "万宁市兴隆华侨农场工业大道合口旅游区1号", "lat": 18.728437, "lng": 110.205908, "note": "距兴隆镇老爸茶和热带植物园仅约5分钟；印尼巴厘与归侨文化主题园，平缓紧凑无需电瓶车，步行1-1.5小时，现场或OTA购票免预约", "amap_nav_url": "https://uri.amap.com/navigation?to=110.205908%2C18.728437%2C%E4%B8%87%E5%AE%81%E5%B7%B4%E5%8E%98%E6%9D%91&mode=car&coordinate=gaode&callnative=1"}]}, {"day": 10, "date": "1月11日 周一", "route": "石梅湾 → 留客村蔡家宅 → 琼海博鳌", "drive": "石梅湾→博鳌约 1 小时 15 分 (85km)", "morning": "石梅湾退房北上，直接到博鳌约1小时15分钟。天气好可在桥海牧场、神州半岛灯塔中选一处，停车步行另算；累了两处都跳过。", "afternoon": "进博鳌前顺路逛万泉河畔【蔡家宅（留客村）】（距博鳌镇15分钟，海南侨乡第一宅，清幽逛45分钟）；随后慢游【博鳌镇】、海的故事或永久会址外围，吃琼海杂粮小吃。玉带滩不作固定安排。", "sunset": "东海岸 · 博鳌海滨晚风散步", "meals": "午：博鳌镇海滨路家常菜 ｜ 晚：博鳌老街琼海杂粮（鸡屎藤粑仔、芒果肠粉、清补凉）。", "bring": "博鳌镇餐饮集中，无需特意自带正餐。", "rain": "博鳌镇老爸茶店或海的故事室内坐着看海听雨。", "stay": "琼海博鳌镇（1/11～1/12，住 1 晚）", "city": "石梅湾 · 博鳌", "hotelDay": 10, "scenic": [], "parking": [{"id": "qiaohai-ranch", "point_ids": [114], "days": [10], "day": "Day 10", "spot": "桥海牧场（顺路可选）", "park": "桥海村 / 桥海牧场村口停车点（选点确认）", "city": "万宁", "addr": "万宁市礼纪镇桥海村牧场入口外", "fee": "现行收费待确认，以现场公示为准", "status": "村道较窄，入口 / 车位以现场引导为准", "tip": "距石梅湾仅约10～15分钟车程；停在村口规范停车区后步行进草甸，勿占窄村道，雨后泥泞直接跳过。", "sources": [{"label": "高德同村点位参考", "url": "https://www.amap.com/place/B0K2ACWX57"}], "checked": "2026-12-12", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%A1%A5%E6%B5%B7%E7%89%A7%E5%9C%BA%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%87%E5%AE%81&callnative=1"}, {"id": "shenzhou-lighthouse", "point_ids": [115], "days": [10], "day": "Day 10", "spot": "神州半岛灯塔（顺路备选）", "park": "神州半岛旅游度假区停车场", "city": "万宁", "addr": "万宁市东澳镇神州半岛旅游度假区内西侧（北侧另有风豪大桥停车场）", "lat": 18.67372, "lng": 110.350942, "fee": "现行收费待确认，以现场公示为准", "status": "停车场地图点位可查", "tip": "车停度假区正规停车场后，老人建议乘景区观光车或在海滩远观灯塔，不强求徒步走完长海堤。", "sources": [{"label": "高德地点资料(西侧)", "url": "https://www.amap.com/place/B0H22HIYJL"}, {"label": "高德地点资料(风豪大桥)", "url": "https://www.amap.com/place/B076A0LPW1"}], "checked": "2026-12-12", "nav_label": "导航停车场", "amap_nav_url": "https://uri.amap.com/navigation?to=110.350942%2C18.67372%2C%E7%A5%9E%E5%B7%9E%E5%8D%8A%E5%B2%9B%E6%97%85%E6%B8%B8%E5%BA%A6%E5%81%87%E5%8C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}, {"id": "cai-mansion", "point_ids": [116], "days": [10], "day": "Day 10", "spot": "蔡家宅（留客村，顺路）", "park": "留客村 / 蔡家宅村口停车场（选点确认）", "city": "琼海", "addr": "琼海市博鳌镇留客村8号八方留客村口停车区", "fee": "现行收费待确认，以现场公示为准（曾有约¥10/次或限时免费反馈）", "status": "宅址高德点位可查；车行入口待选点确认", "tip": "万宁去博鳌顺路拐入，距博鳌镇约15分钟；车停村口后步行或乘电瓶车进蔡家宅，勿驶入村内窄巷。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B07660LNGZ"}], "checked": "2026-12-12", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E8%94%A1%E5%AE%B6%E5%AE%85%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E7%90%BC%E6%B5%B7&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "停车场地图点位可查", "id": "boao-town", "point_ids": [78, 79], "days": [10], "spot": "博鳌镇 / 海的故事", "park": "海的故事地上停车场", "city": "琼海", "addr": "琼海市博鳌镇听海路与玉带路交叉口南40米", "lat": 19.164015, "lng": 110.591417, "tip": "适合海边和镇区慢逛；这是镇内停车点，不是东屿岛永久会址停车场。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B0FFISG19D"}], "checked": "2026-12-09", "day": "Day 10", "nav_label": "导航停车场", "amap_nav_url": "https://uri.amap.com/navigation?to=110.591417%2C19.164015%2C%E6%B5%B7%E7%9A%84%E6%95%85%E4%BA%8B%E5%9C%B0%E4%B8%8A%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "停车场地图点位可查", "id": "boao-forum", "point_ids": [78], "days": [10], "spot": "博鳌永久会址 / 玉带滩乘船（备选）", "park": "博鳌亚洲论坛永久会址景区西门停车场", "city": "琼海", "addr": "琼海市博鳌镇东屿岛迎宾路，永久会址景区西门", "lat": 19.133135, "lng": 110.560928, "alternative": true, "tip": "只有决定去永久会址才导航这里；玉带滩不能直接开车上去，需先向景区确认当天售票和乘船码头，再决定是否买船票。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B0766003RO"}], "checked": "2026-12-09", "day": "Day 10", "nav_label": "导航停车场", "amap_nav_url": "https://uri.amap.com/navigation?to=110.560928%2C19.133135%2C%E5%8D%9A%E9%B3%8C%E4%BA%9A%E6%B4%B2%E8%AE%BA%E5%9D%9B%E6%B0%B8%E4%B9%85%E4%BC%9A%E5%9D%80%E6%99%AF%E5%8C%BA%E8%A5%BF%E9%97%A8%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}], "foods": [{"day": 10, "type": "美食小吃", "name": "博鳌老街/海滨路小吃（琼海杂粮/清补凉）", "addr": "琼海市博鳌镇海滨路一带", "lat": 19.1639, "lng": 110.59, "note": "琼海是海南杂粮小吃之乡：推荐鸡屎藤粑仔、芒果肠粉、草寮咖啡/老爸茶、椰奶清补凉", "id": 79, "amap_nav_url": "https://uri.amap.com/navigation?to=110.59%2C19.1639%2C%E5%8D%9A%E9%B3%8C%E8%80%81%E8%A1%97%2F%E6%B5%B7%E6%BB%A8%E8%B7%AF%E5%B0%8F%E5%90%83%EF%BC%88%E7%90%BC%E6%B5%B7%E6%9D%82%E7%B2%AE%2F%E6%B8%85%E8%A1%A5%E5%87%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}], "supplies": [], "rainSpots": [], "spots": [{"id": 114, "day": 10, "type": "备选", "name": "万宁桥海牧场（顺路田园可选）", "addr": "万宁市礼纪镇桥海村", "lat": 18.676012, "lng": 110.329179, "note": "退房北上博鳌时可与神州半岛灯塔择一短停。田园草甸雨后泥泞，直接跳过。", "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%A1%A5%E6%B5%B7%E7%89%A7%E5%9C%BA&city=%E4%B8%87%E5%AE%81&callnative=1"}, {"id": 115, "day": 10, "type": "备选", "name": "神州半岛灯塔（顺路备选）", "addr": "万宁市东澳镇神州半岛旅游度假区", "lat": 18.67372, "lng": 110.350942, "note": "地图标记和驾车导航指向度假区停车场，不是塔下。到场还要接驳或步行，老人可在海滩远观；与桥海牧场择一即可。", "amap_nav_url": "https://uri.amap.com/navigation?to=110.350942%2C18.67372%2C%E7%A5%9E%E5%B7%9E%E5%8D%8A%E5%B2%9B%E6%97%85%E6%B8%B8%E5%BA%A6%E5%81%87%E5%8C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}, {"id": 116, "day": 10, "type": "景点", "name": "蔡家宅（留客村·海南侨乡第一宅）", "addr": "琼海市博鳌镇留客村8号", "lat": 19.132118, "lng": 110.535082, "note": "石梅湾去博鳌顺路拐入，距博鳌镇约15分钟；1934年南洋华侨合院大宅（国保单位），清幽平缓逛45分钟，免预约，门票以村口当日公示为准", "amap_nav_url": "https://uri.amap.com/search?keyword=%E8%94%A1%E5%AE%B6%E5%AE%85&city=%E7%90%BC%E6%B5%B7&callnative=1"}, {"day": 10, "type": "景点", "name": "琼海博鳌镇（含论坛会址外围）", "addr": "琼海市博鳌镇", "lat": 19.162072, "lng": 110.585814, "note": "下午游博鳌镇、论坛会址外围或海边；玉带滩需乘船不作固定安排", "id": 78, "amap_nav_url": "https://uri.amap.com/navigation?to=110.585814%2C19.162072%2C%E7%90%BC%E6%B5%B7%E5%8D%9A%E9%B3%8C%E9%95%87%EF%BC%88%E5%90%AB%E8%AE%BA%E5%9D%9B%E4%BC%9A%E5%9D%80%E5%A4%96%E5%9B%B4%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}]}, {"day": 11, "date": "1月12日 周二", "route": "南海博物馆 → 潭门 → 文昌", "drive": "博鳌→潭门 15 分 → 文昌 1 小时 10 分", "morning": "上午参观【中国（海南）南海博物馆】（1月12日周二，通常开放；以馆方公告为准，提前预约；全室内有电梯，参观2～3小时）。", "afternoon": "中午到【潭门渔港】吃海鲜粥和清蒸鱼；午后开车约 1 小时 10 分前往文昌市区入住，顺路可在文昌旺佳旺超市补给。", "sunset": "南海博物馆室内恒温 · 傍晚抵文昌", "meals": "午：潭门渔港明码标价海鲜粥/清蒸鱼 ｜ 晚：文昌市区家常菜或老爸茶。", "bring": "博物馆内禁止饮食，水杯放包里即可。", "rain": "当天核心就是全室内恒温博物馆，几乎完全不受下雨影响。", "stay": "文昌市区（1/12～1/13，住 1 晚）", "city": "潭门 · 文昌", "hotelDay": 11, "scenic": [{"name": "中国（海南）南海博物馆", "day": "Day 11 (1/12 周二)", "duration": "2.5～3 小时", "ticket": "免费参观，预约与开放时间以馆方最新公告为准。常规周二至周日开放，周一闭馆（法定节假日除外）；1月12日为周二。", "wheelchair": "国家一级博物馆，全馆室内恒温、直梯扶梯齐全，游客中心可免费借轮椅。", "route_steps": ["一楼大厅安检", "南海人文历史展厅", "南海自然生态标本", "出水文物/沉船展厅", "休息区歇脚", "开车5分赴潭门午餐"], "tips": "官网列常规开放时间9:30—17:30、17:00停止入馆；2027年具体开放及预约安排请提前致电0898-62605666确认。馆内空调偏凉，给老人带薄开衫。", "lat": 19.227697, "lng": 110.606434, "miniapp": "中国海南南海博物馆", "parking_ids": ["south-sea"], "intro": "国家一级综合博物馆，展示南海历史、海上丝路、出水沉船文物与海洋生态，全室内恒温有电梯。", "booking": "免费参观但需提前实名预约！在官网（nanhaimuseum.org/cgyy）或微信公众号“中国南海博物馆”菜单“参观导览—门票预约”办理；咨询 0898-62605666（周一闭馆，Day 11周二开放）。"}], "parking": [{"fee": "游客资料称免费；官网仅确认北区可停车，未明示长期免收费", "status": "免费线索，出发前向馆方确认", "id": "south-sea", "point_ids": [84], "days": [11], "spot": "中国（海南）南海博物馆", "park": "中国（海南）南海博物馆北区停车场", "city": "琼海", "addr": "琼海市潭门镇博物馆路1号，博物馆北区车辆停泊处", "tip": "先确认北区入口和当日停车规则；咨询0898-62605666。免费入馆与免费停车分开核对。", "sources": [{"label": "博物馆官网其它服务", "url": "http://www.nanhaimuseum.org/qtfw"}, {"label": "2026年游客停车资料", "url": "https://post.smzdm.com/p/aggm76m6/"}], "checked": "2026-12-09", "day": "Day 11", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E4%B8%AD%E5%9B%BD%EF%BC%88%E6%B5%B7%E5%8D%97%EF%BC%89%E5%8D%97%E6%B5%B7%E5%8D%9A%E7%89%A9%E9%A6%86%E5%8C%97%E5%8C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E7%90%BC%E6%B5%B7&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "渔港位置已查；停车场入口未核实", "id": "tanmen", "point_ids": [85], "days": [11], "spot": "潭门渔港（午餐 / 看港）", "park": "潭门中心渔港周边停车场（选点确认）", "city": "琼海", "addr": "琼海市潭门镇富港街96号正对面中心渔港周边", "tip": "链接按渔港位置查周边停车场，不直接导航进作业码头。用餐前也可向所选餐馆确认自有车位。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B07660LN7D"}], "checked": "2026-12-09", "day": "Day 11", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%BD%AD%E9%97%A8%E4%B8%AD%E5%BF%83%E6%B8%94%E6%B8%AF%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E7%90%BC%E6%B5%B7&callnative=1", "search_keyword": "潭门中心渔港 停车场"}], "foods": [{"day": 11, "type": "美食小吃", "name": "潭门镇渔港海鲜家常菜", "addr": "琼海市潭门镇富港街/中心渔港一带", "lat": 19.24169, "lng": 110.61694, "note": "逛完南海博物馆开车5分钟即达，推荐海鲜粥、清蒸石斑/白灼虾，明码标价适合午餐", "id": 85, "amap_nav_url": "https://uri.amap.com/navigation?to=110.61694%2C19.24169%2C%E6%BD%AD%E9%97%A8%E9%95%87%E6%B8%94%E6%B8%AF%E6%B5%B7%E9%B2%9C%E5%AE%B6%E5%B8%B8%E8%8F%9C&mode=car&coordinate=gaode&callnative=1"}], "supplies": [{"day": 11, "type": "超市补给", "name": "文昌旺佳旺超市（文城镇）", "addr": "文昌市文城镇文建路一带", "lat": 19.6115, "lng": 110.7565, "note": "海南本土大型连锁超市，好停车、明码标价，适合后半程补给", "id": 86, "amap_nav_url": "https://uri.amap.com/navigation?to=110.7565%2C19.6115%2C%E6%96%87%E6%98%8C%E6%97%BA%E4%BD%B3%E6%97%BA%E8%B6%85%E5%B8%82%EF%BC%88%E6%96%87%E5%9F%8E%E9%95%87%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}], "rainSpots": [], "spots": [{"day": 11, "type": "景点", "name": "中国（海南）南海博物馆（全室内恒温）", "addr": "琼海市潭门镇博物馆路1号", "lat": 19.227697, "lng": 110.606434, "note": "1月12日周二参观，通常避开周一闭馆；提前确认馆方开放时间和预约，室内有电梯。", "id": 84, "amap_nav_url": "https://uri.amap.com/navigation?to=110.606434%2C19.227697%2C%E4%B8%AD%E5%9B%BD%EF%BC%88%E6%B5%B7%E5%8D%97%EF%BC%89%E5%8D%97%E6%B5%B7%E5%8D%9A%E7%89%A9%E9%A6%86%EF%BC%88%E5%85%A8%E5%AE%A4%E5%86%85%E6%81%92%E6%B8%A9%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}]}, {"day": 12, "date": "1月13日 周三", "route": "文昌孔庙 & 文南老街 → (龙楼备选) → 海口云洞日落", "drive": "文昌→海口约 1 小时 15 分 (75km)", "morning": "停文南老街西北侧停车场，步行3～5分钟无缝连逛【文昌孔庙】（海南第一庙，约45分钟）与【文南老街】（廊檐挡雨、老爸茶），午饭吃正宗白切文昌鸡；时间足可过清澜大桥二选一顺路看【东郊椰林】或全室内的【文昌航天科普中心】。", "afternoon": "午后开车前往海口办理入住；可在【海口大润发/旺佳旺】做第 3 次补给并顺便买手信。", "sunset": "18:05 海口云洞图书馆 / 世纪公园日落", "meals": "午：文南老街老爸茶 + 白切文昌鸡 ｜ 晚：海口市区/骑楼周边家常菜。", "bring": "看云洞日落前如老人易饿，车上先吃点面包或水果垫一下。", "rain": "文南老街有骑楼廊檐不怕小雨；若去龙楼优先选全室内的文昌航天科普中心；海口下雨取消海边日落，酒店周边用餐。", "stay": "海口骑楼老街/市中心（1/13～1/16，连住3晚；若1/15返程只订2晚）", "city": "文昌 · 海口", "hotelDay": 12, "scenic": [{"name": "海口骑楼老街 & 云洞日落", "day": "Day 12～13", "duration": "各 2 小时", "ticket": "均免费开放（云洞图书馆入室内需预约，外部海边步道看日落免预约）。", "wheelchair": "全程平地无台阶，骑楼连廊可遮阳挡雨，轮椅推行极友好。", "route_steps": ["Day12 17:30 云洞/世纪公园", "看18:05日落+世纪大桥亮灯", "Day13 15:30 骑楼中山路", "向北步行3分打卡海口钟楼", "水巷口吃辣汤饭/买手信"], "tips": "把老街和云洞分成两天傍晚走，既能看海口最美日落，又能慢慢逛南洋建筑吃小吃，完全不累。", "lat": 20.042682, "lng": 110.342036, "miniapp": "海口云洞图书馆 / 骑楼老街", "parking_ids": ["century", "qilou"], "intro": "云洞图书馆与世纪公园看海口湾最美日落；骑楼老街融合南洋与琼北建筑，向北步行3分钟即达百年红砖海口钟楼。", "booking": "户外步道、骑楼老街与海口钟楼外景均免费免预约；若进入云洞图书馆室内，需提前通过“海口云洞图书馆”公众号/小程序实名预约。"}, {"name": "文昌孔庙 & 文南老街（零挪车串联）", "day": "Day 12 (1/13)", "duration": "2～2.5 小时", "intro": "文昌孔庙（海南第一庙，全国唯一不开南大门的古孔庙）距文南老街仅约250米，停一次车即可步行串联古建、骑楼、老爸茶与白切文昌鸡。", "booking": "均无需提前预约；文昌孔庙现场或OTA购票（成人参考约¥13～15，08:30～18:00），文南老街免费开放。", "ticket": "文昌孔庙约¥13～15（老人优待以现场为准）；文南老街免费。", "wheelchair": "孔庙庭院与文南老街均为平地，老街骑楼连廊可遮阳挡雨，轮椅与老人慢走都很友好。", "route_steps": ["停文南老街西北侧停车场", "步行3分逛文昌孔庙", "步行回文南老街骑楼", "喝老爸茶歇脚", "午饭吃白切文昌鸡配鸡油饭"], "tips": "如需顺路体验航天或椰林，午饭后可二选一前往龙楼片区的【文昌航天科普中心】（全室内免预约）或【东郊椰林】。", "lat": 19.617297, "lng": 110.753529, "miniapp": "文昌孔庙 / 文南老街", "parking_ids": ["wennan", "wenchang-space"]}], "parking": [{"fee": "现行收费待确认，以现场公示为准", "status": "停车场地图点位可查", "id": "wennan", "point_ids": [91, 94, 117], "days": [12], "spot": "文南老街 / 文昌孔庙（步行串联）", "park": "文南老街西北侧地上停车场", "city": "文昌", "addr": "文昌市沿江西路与文东里交叉口西北160米", "lat": 19.615925, "lng": 110.752075, "tip": "停一次车即可步行3～5分钟无缝连逛文昌孔庙（文东里20号）与文南老街，无需二次挪车；入场看收费公示。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B0LKBXVNXD"}, {"label": "文昌孔庙资料", "url": "https://ditu.amap.com/place/B07650044O"}], "checked": "2026-12-09", "day": "Day 12", "nav_label": "导航停车场", "amap_nav_url": "https://uri.amap.com/navigation?to=110.752075%2C19.615925%2C%E6%96%87%E5%8D%97%E8%80%81%E8%A1%97%E8%A5%BF%E5%8C%97%E4%BE%A7%E5%9C%B0%E4%B8%8A%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "需在高德选点核对车行入口", "id": "century", "point_ids": [92], "days": [12], "spot": "云洞图书馆 / 世纪公园", "park": "世纪公园1号停车场", "city": "海口", "addr": "海口市龙华区世纪公园南侧，世纪公园路附近", "tip": "在高德确认1号停车场车行入口；停好再按步行路线到云洞。华彩海口湾在桥另一侧，不能当作步行5分钟的同址备选。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B03820OYFW"}], "checked": "2026-12-09", "day": "Day 12", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E4%B8%96%E7%BA%AA%E5%85%AC%E5%9B%AD1%E5%8F%B7%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%B5%B7%E5%8F%A3&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "酒店有停车设施；非住客接待 / 入口待确认", "id": "coconut-grove", "point_ids": [93], "days": [12], "spot": "东郊椰林（备选）", "park": "东郊椰林百莱玛度假村停车场", "city": "文昌", "addr": "文昌市东郊镇椰林湾路东郊椰林风景区内，百莱玛度假村", "tip": "先询问是否接待非住客及收费，不把酒店停车当免费公共停车；若不接待则使用所订酒店或现场明确开放的正规车位，不占村道。", "sources": [{"label": "同址住宿停车设施资料", "url": "https://hotels.ctrip.com/hotels/108702995.html"}], "checked": "2026-12-09", "day": "Day 12", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E4%B8%9C%E9%83%8A%E6%A4%B0%E6%9E%97%E7%99%BE%E8%8E%B1%E7%8E%9B%E5%BA%A6%E5%81%87%E6%9D%91%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%96%87%E6%98%8C&callnative=1"}, {"id": "wenchang-space", "point_ids": [118], "days": [12], "day": "Day 12", "spot": "文昌航天科普中心（龙楼备选）", "park": "文昌航天科普中心停车场（选点确认）", "city": "文昌", "addr": "文昌市龙楼镇航天大道东侧游客到访中心外", "fee": "现行收费待确认，以现场公示为准（多篇游记提及配免费大型停车场，仍以到场公示为准）", "status": "场馆高德点位可查；车行入口待选点确认", "tip": "与东郊椰林/铜鼓岭同在龙楼片区，按高德确认游客到访中心车行入口；勿混淆文昌市区的“文昌市航天科普馆”。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B0FFHOJHZ9"}], "checked": "2026-12-12", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%96%87%E6%98%8C%E8%88%AA%E5%A4%A9%E7%A7%91%E6%99%AE%E4%B8%AD%E5%BF%83%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%96%87%E6%98%8C&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "停车导航资料；车行入口待选点确认", "id": "tongguling", "point_ids": [], "days": [12], "spot": "铜鼓岭（仅保留备选，不增加必去行程）", "park": "海南铜鼓岭景区停车场", "city": "文昌", "addr": "文昌市龙楼镇S316铜鼓岭景区游客中心停车区", "tip": "先在高德确认景区停车场入口，不直接导航山顶；老人不想爬坡就跳过，不改变原路线安排。", "sources": [{"label": "停车交通资料（非官方）", "url": "https://wenku.baidu.com/view/8d2e8723ba23482fb4daa58da0116c175e0e1e3e.html"}], "checked": "2026-12-09", "day": "Day 12", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%B5%B7%E5%8D%97%E9%93%9C%E9%BC%93%E5%B2%AD%E6%99%AF%E5%8C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%96%87%E6%98%8C&callnative=1"}], "foods": [{"day": 12, "type": "美食小吃", "name": "文南老街老爸茶 & 正宗白切文昌鸡", "addr": "文昌市文城镇文南街/文建路一带", "lat": 19.614, "lng": 110.7535, "note": "上午逛老街喝老爸茶（旺溪中西茶店等），午饭吃正宗白切文昌鸡配鸡油饭（肉质软嫩清淡）", "id": 94, "amap_nav_url": "https://uri.amap.com/navigation?to=110.7535%2C19.614%2C%E6%96%87%E5%8D%97%E8%80%81%E8%A1%97%E8%80%81%E7%88%B8%E8%8C%B6+%26+%E6%AD%A3%E5%AE%97%E7%99%BD%E5%88%87%E6%96%87%E6%98%8C%E9%B8%A1&mode=car&coordinate=gaode&callnative=1"}], "supplies": [{"day": 12, "type": "超市补给", "name": "【主力补给3】海口大润发（国兴店）/ 旺佳旺超市", "addr": "海口市琼山区国兴大道与龙华区", "lat": 20.0172, "lng": 110.3585, "note": "返程前最后大补给：一站买齐椰子糖、椰子粉、兴隆咖啡、白胡椒粉等海南手信，比景区便宜且正规", "id": 95, "amap_nav_url": "https://uri.amap.com/navigation?to=110.3585%2C20.0172%2C%E3%80%90%E4%B8%BB%E5%8A%9B%E8%A1%A5%E7%BB%993%E3%80%91%E6%B5%B7%E5%8F%A3%E5%A4%A7%E6%B6%A6%E5%8F%91%EF%BC%88%E5%9B%BD%E5%85%B4%E5%BA%97%EF%BC%89%2F+%E6%97%BA%E4%BD%B3%E6%97%BA%E8%B6%85%E5%B8%82&mode=car&coordinate=gaode&callnative=1"}], "rainSpots": [], "spots": [{"id": 117, "day": 12, "type": "景点", "name": "文昌孔庙（海南第一庙）", "addr": "文昌市文城镇文东里20号", "lat": 19.617297, "lng": 110.753529, "note": "距文南老街仅250米，停一次车即可步行3-5分钟无缝连逛！全国唯一不开南大门的古孔庙，平缓清幽逛45分钟，现场/OTA购票免预约", "amap_nav_url": "https://uri.amap.com/navigation?to=110.753529%2C19.617297%2C%E6%96%87%E6%98%8C%E5%AD%94%E5%BA%99&mode=car&coordinate=gaode&callnative=1"}, {"day": 12, "type": "景点", "name": "文南老街（骑楼廊檐挡雨）", "addr": "文昌市文城镇文南街", "lat": 19.615215, "lng": 110.752752, "note": "南洋骑楼老街，与文昌孔庙仅距250米，停一次车即可步行连逛；廊檐遮阳挡雨，适合上午慢走喝老爸茶", "id": 91, "amap_nav_url": "https://uri.amap.com/navigation?to=110.752752%2C19.615215%2C%E6%96%87%E5%8D%97%E8%80%81%E8%A1%97%EF%BC%88%E9%AA%91%E6%A5%BC%E5%BB%8A%E6%AA%90%E6%8C%A1%E9%9B%A8%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 12, "type": "景点", "name": "海口云洞图书馆/世纪公园（海口最美日落）", "addr": "海口市龙华区世纪广场路1号", "lat": 20.0448, "lng": 110.3125, "note": "约18:05看海口最美海边日落和世纪大桥亮灯，全程平地步道无台阶，非常适合老人散步", "id": 92, "amap_nav_url": "https://uri.amap.com/navigation?to=110.3125%2C20.0448%2C%E6%B5%B7%E5%8F%A3%E4%BA%91%E6%B4%9E%E5%9B%BE%E4%B9%A6%E9%A6%86%2F%E4%B8%96%E7%BA%AA%E5%85%AC%E5%9B%AD%EF%BC%88+%E6%B5%B7%E5%8F%A3%E6%9C%80%E7%BE%8E%E6%97%A5%E8%90%BD%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"day": 12, "type": "备选", "name": "东郊椰林", "addr": "文昌市东郊镇椰林湾路33号", "lat": 19.530677, "lng": 110.864306, "note": "晴天可选短途海边椰林游览", "id": 93, "amap_nav_url": "https://uri.amap.com/navigation?to=110.864306%2C19.530677%2C%E4%B8%9C%E9%83%8A%E6%A4%B0%E6%9E%97&mode=car&coordinate=gaode&callnative=1"}, {"id": 118, "day": 12, "type": "备选", "name": "文昌航天科普中心（龙楼备选）", "addr": "文昌市龙楼镇航天大道东侧", "lat": 19.650802, "lng": 110.943026, "note": "与东郊椰林同在龙楼片区，全室内空调展馆（火箭残骸与1:1空间站展品），无需预约随买随进，70岁以上凭身份证免票（以现场为准）", "amap_nav_url": "https://uri.amap.com/navigation?to=110.943026%2C19.650802%2C%E6%96%87%E6%98%8C%E8%88%AA%E5%A4%A9%E7%A7%91%E6%99%AE%E4%B8%AD%E5%BF%83&mode=car&coordinate=gaode&callnative=1"}]}, {"day": 13, "date": "1月14日 周四", "route": "海口火山口(或省博+五公祠) → 骑楼老街 & 钟楼", "drive": "市区→火山口单程约 35 分钟", "morning": "晴好腿脚好时游【雷琼海口火山群世界地质公园】（买观光车、台阶量力）；若不想爬台阶或遇小雨，改走同片区（相距5分钟）的【海南省博物馆】（免费预约全室内）+【海口五公祠】（2026年修缮重开，园林平缓）。", "afternoon": "回酒店午休，15:30后慢逛【海口骑楼老街】、向北步行3分钟顺路打卡【海口钟楼】与海口湾傍晚灯光，在水巷口吃辣汤饭/老爸茶并买手信。", "sunset": "骑楼老街傍晚灯火与小吃", "meals": "午：火山口外围农家菜或回市区 ｜ 晚：水巷口辣汤饭（少胡椒）、老爸茶、海南粉、老盐柠檬水。", "bring": "去火山口建议带水和小零食，园区内正规餐馆少。 若票面为1月15日，今天直接改为机动，不预约、不赶景点。", "rain": "取消火山口，上午改去同片区的【海南省博物馆】+小雨可逛【五公祠】；下午骑楼老街有廊檐，小雨也能逛。", "stay": "继续住海口原酒店（第2晚）", "city": "海口火山口 · 骑楼", "hotelDay": 12, "scenic": [{"name": "海口骑楼老街 & 云洞日落", "day": "Day 12～13", "duration": "各 2 小时", "ticket": "均免费开放（云洞图书馆入室内需预约，外部海边步道看日落免预约）。", "wheelchair": "全程平地无台阶，骑楼连廊可遮阳挡雨，轮椅推行极友好。", "route_steps": ["Day12 17:30 云洞/世纪公园", "看18:05日落+世纪大桥亮灯", "Day13 15:30 骑楼中山路", "向北步行3分打卡海口钟楼", "水巷口吃辣汤饭/买手信"], "tips": "把老街和云洞分成两天傍晚走，既能看海口最美日落，又能慢慢逛南洋建筑吃小吃，完全不累。", "lat": 20.042682, "lng": 110.342036, "miniapp": "海口云洞图书馆 / 骑楼老街", "parking_ids": ["century", "qilou"], "intro": "云洞图书馆与世纪公园看海口湾最美日落；骑楼老街融合南洋与琼北建筑，向北步行3分钟即达百年红砖海口钟楼。", "booking": "户外步道、骑楼老街与海口钟楼外景均免费免预约；若进入云洞图书馆室内，需提前通过“海口云洞图书馆”公众号/小程序实名预约。"}, {"name": "雷琼海口火山群世界地质公园", "day": "Day 13 (1/14)", "duration": "2～3 小时", "ticket": "成人约 ¥54，观光车约 ¥20；65岁以上老人凭身份证免首道门票。", "wheelchair": "主步道可走，但核心马鞍岭火山口有较多火山石台阶，老人量力而行。", "route_steps": ["景区入口", "乘观光车", "火山科普馆(室内)", "火山石古民居", "马鞍岭观景台(量力)", "乘车出园"], "tips": "不要强求老人爬完马鞍岭所有石阶，走到半山观景台即可远眺；如遇下雨直接替换为全室内的【海南省博物馆】。", "lat": 19.927625, "lng": 110.221197, "miniapp": "海口火山口公园", "parking_ids": ["volcano"], "intro": "万年前喷发形成的休眠火山群与熔岩隧道，可看马鞍岭火山口、火山科普馆与玄武岩古民居。", "booking": "需购景区门票，可通过雷琼地质公园官网或官方微信公众号“海南火山口公园”在线购票，也可现场购票；65岁以上老人凭身份证免首道门票。"}, {"name": "海南省博物馆 & 五公祠（文化/雨天线）", "day": "Day 13 (1/14 备选)", "duration": "3～3.5 小时", "intro": "两馆同在海口琼山国兴—海府片区，相距仅5分钟车程：省博展示海南历史与黎苗非遗，五公祠（海南第一楼，2026年修缮重开）纪念苏东坡等五公。", "booking": "海南省博物馆免费但需实名预约（“海南省博物馆”公众号或 ticket.hnswb.net，周一闭馆）；五公祠散客免预约，现场窗口购票（日场参考¥17，70岁以上免票）。", "ticket": "省博免费；五公祠成人约¥17、优待¥12、70岁以上免票。", "wheelchair": "省博全室内恒温有直梯且配免费室外停车场；五公祠园林基本平缓，适合替代火山口爬台阶。", "route_steps": ["停海南省博物馆室外免费车场", "参观海南历史与黎苗非遗馆", "开车5分赴五公祠地下车库", "慢逛海南第一楼园林", "回市区午休再逛骑楼"], "tips": "如果Day 13下雨或老人不想爬火山口石阶，强烈推荐直接切换这条轻松高质的海口文化线！", "lat": 20.006694, "lng": 110.359761, "miniapp": "海南省博物馆 / 海口市五公祠景区", "parking_ids": ["hainan-museum", "wugong-temple"]}], "parking": [{"fee": "现行收费待确认，以现场公示为准", "status": "需在高德选点核对车行入口", "id": "volcano", "point_ids": [101], "days": [13], "spot": "雷琼海口火山群世界地质公园", "park": "雷琼世界地质公园（海口园区）售票处地上停车场", "city": "海口", "addr": "海口市秀英区石山镇风景路89号，园区售票处外", "tip": "在高德核对停车场车行入口；景区内石阶较多，停车后先评估老人体力，雨天改去海南省博物馆。", "sources": [{"label": "园区周边停车位置资料", "url": "https://www.modiauto.com.cn/parking/h63571.html"}], "checked": "2026-12-09", "day": "Day 13", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E9%9B%B7%E7%90%BC%E4%B8%96%E7%95%8C%E5%9C%B0%E8%B4%A8%E5%85%AC%E5%9B%AD%EF%BC%88%E6%B5%B7%E5%8F%A3%E5%9B%AD%E5%8C%BA%EF%BC%89%E5%94%AE%E7%A5%A8%E5%A4%84%E5%9C%B0%E4%B8%8A%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%B5%B7%E5%8F%A3&callnative=1"}, {"fee": "现行收费待确认，以现场公示为准", "status": "需在高德选点核对车行入口", "id": "qilou", "point_ids": [102, 103, 120], "days": [13], "spot": "海口骑楼老街 / 海口钟楼 / 水巷口", "park": "友谊商业广场停车场", "city": "海口", "addr": "海口市龙华区大同路2号友谊商业广场", "tip": "先在高德选车库入口，逛骑楼老街后向北步行约3分钟即达海口钟楼；若住附近酒店，留车酒店更轻松。不要开进中山路。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B038202X1S"}], "checked": "2026-12-09", "day": "Day 13", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E5%8F%8B%E8%B0%8A%E5%95%86%E4%B8%9A%E5%B9%BF%E5%9C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%B5%B7%E5%8F%A3&callnative=1"}, {"fee": "官网明确：免费室外停车场", "status": "官网免费停车信息（仍以到场公示为准）", "id": "hainan-museum", "point_ids": [104], "days": [13], "spot": "海南省博物馆（雨天/文化线）", "park": "海南省博物馆室外停车场", "city": "海口", "addr": "海口市琼山区国兴大道76号，海南省博物馆院内室外停车区", "tip": "官网现列76号，旧攻略常写68号；按博物馆停车入口选点，不把地下停车或省图书馆停车混为一谈。", "sources": [{"label": "海南省博物馆官网交通服务", "url": "https://www.hainanmuseum.org/hnbwgcms/node/627"}], "checked": "2026-12-09", "day": "Day 13", "nav_label": "高德选点导航", "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%B5%B7%E5%8D%97%E7%9C%81%E5%8D%9A%E7%89%A9%E9%A6%86%E5%AE%A4%E5%A4%96%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%B5%B7%E5%8F%A3&callnative=1"}, {"id": "wugong-temple", "point_ids": [119], "days": [13], "day": "Day 13", "spot": "海口五公祠（文化线备选）", "park": "海口五公祠地下停车场", "city": "海口", "addr": "海口市琼山区红城湖路86号", "lat": 20.006694, "lng": 110.359761, "fee": "现行收费待确认，以现场公示为准", "status": "停车场地图点位可查", "tip": "距海南省博物馆仅约5分钟车程，停好地下车库步行入园；适合不想爬火山口或小雨时与省博连逛。", "sources": [{"label": "高德地点资料", "url": "https://www.amap.com/place/B0JA6AE4HP"}], "checked": "2026-12-12", "nav_label": "导航停车场", "amap_nav_url": "https://uri.amap.com/navigation?to=110.359761%2C20.006694%2C%E6%B5%B7%E5%8F%A3%E4%BA%94%E5%85%AC%E7%A5%A0%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}], "foods": [{"day": 13, "type": "美食小吃", "name": "骑楼老街/水巷口小吃（辣汤饭/老爸茶/海南粉）", "addr": "海口市龙华区水巷口/博爱南路", "lat": 20.0438, "lng": 110.3442, "note": "海口地道小吃集中地：水巷口辣汤饭（胡椒猪杂汤配饭，暖胃）、聚福安/恒兴发老爸茶、老盐柠檬水、海南粉", "id": 103, "amap_nav_url": "https://uri.amap.com/navigation?to=110.3442%2C20.0438%2C%E9%AA%91%E6%A5%BC%E8%80%81%E8%A1%97%2F%E6%B0%B4%E5%B7%B7%E5%8F%A3%E5%B0%8F%E5%90%83%EF%BC%88%E8%BE%A3%E6%B1%A4%E9%A5%AD%2F%E8%80%81%E7%88%B8%E8%8C%B6%2F%E6%B5%B7%E5%8D%97%E7%B2%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}], "supplies": [], "rainSpots": [{"day": 13, "type": "雨天室内", "name": "海南省博物馆（雨天室内首选）", "addr": "海口市琼山区国兴大道76号（博物馆官网现列地址）", "lat": 20.0149, "lng": 110.3698, "note": "下雨天替代火山口的绝佳室内去处：免费预约、全室内恒温有电梯，展示海南历史与黎苗文化（周一闭馆，1/14周四正常开）", "id": 104, "amap_nav_url": "https://uri.amap.com/navigation?to=110.3698%2C20.0149%2C%E6%B5%B7%E5%8D%97%E7%9C%81%E5%8D%9A%E7%89%A9%E9%A6%86%EF%BC%88%E9%9B%A8%E5%A4%A9%E5%AE%A4%E5%86%85%E9%A6%96%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}], "spots": [{"day": 13, "type": "景点", "name": "雷琼海口火山群世界地质公园", "addr": "海口市秀英区石山镇风景路89号", "lat": 19.927625, "lng": 110.221197, "note": "晴好时上午游览2-3小时（买观光车，台阶量力而行）；65岁以上老人免首道门票", "id": 101, "amap_nav_url": "https://uri.amap.com/navigation?to=110.221197%2C19.927625%2C%E9%9B%B7%E7%90%BC%E6%B5%B7%E5%8F%A3%E7%81%AB%E5%B1%B1%E7%BE%A4%E4%B8%96%E7%95%8C%E5%9C%B0%E8%B4%A8%E5%85%AC%E5%9B%AD&mode=car&coordinate=gaode&callnative=1"}, {"id": 119, "day": 13, "type": "备选", "name": "海口五公祠（海南第一楼·文化线）", "addr": "海口市琼山区海府路169号", "lat": 20.006694, "lng": 110.359761, "note": "距海南省博物馆仅5分钟车程！2026年7月修缮重开，园林平缓纪念苏东坡等五公；散客免预约现场购票（70岁以上免票），适合替代火山口或与省博连逛", "amap_nav_url": "https://uri.amap.com/navigation?to=110.359761%2C20.006694%2C%E6%B5%B7%E5%8F%A3%E4%BA%94%E5%85%AC%E7%A5%A0&mode=car&coordinate=gaode&callnative=1"}, {"day": 13, "type": "景点", "name": "海口骑楼老街（骑楼廊檐挡雨）", "addr": "海口市龙华区中山路", "lat": 20.042682, "lng": 110.342036, "note": "下午15:30后逛骑楼老街、买手信，向北步行3分钟即达海口钟楼，小雨也能在骑楼廊下逛", "id": 102, "amap_nav_url": "https://uri.amap.com/navigation?to=110.342036%2C20.042682%2C%E6%B5%B7%E5%8F%A3%E9%AA%91%E6%A5%BC%E8%80%81%E8%A1%97%EF%BC%88%E9%AA%91%E6%A5%BC%E5%BB%8A%E6%AA%90%E6%8C%A1%E9%9B%A8%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}, {"id": 120, "day": 13, "type": "景点", "name": "海口钟楼（骑楼步行顺路）", "addr": "海口市龙华区长堤路（骑楼老街北侧）", "lat": 20.044102, "lng": 110.342121, "note": "与海口骑楼老街隔街相望，逛完老街向北步行约3分钟即可打卡百年红砖报时钟楼与海口湾傍晚灯光，免费免预约，共用老街停车", "amap_nav_url": "https://uri.amap.com/navigation?to=110.342121%2C20.044102%2C%E6%B5%B7%E5%8F%A3%E9%92%9F%E6%A5%BC&mode=car&coordinate=gaode&callnative=1"}]}, {"day": 14, "date": "1月15日 周五", "route": "海口原酒店 · 全天机动，不换住处", "drive": "无固定车程，可全天不开车", "morning": "不订门票或时段。睡到自然醒，在住处附近吃早饭。", "afternoon": "默认回房午休。若此前天气不好、错过骑楼老街，且大家想出门，就近补这一处；若前段晚到海口，今天只用来抵达或恢复，不往南折返。", "sunset": "傍晚可在酒店附近吃饭；核对次日火车和还车车位。", "meals": "午：住处附近的老爸茶或简餐 ｜ 晚：酒店周边家常菜。", "bring": "本日已含在15天里。若票面是1月15日，改在1月14日休息，今天按返程指引去海口站，不延住或延租。", "rain": "雨大或风大就在酒店休息，不再临时预约室内景点。", "stay": "海口原酒店（第3晚，次日退房）", "city": "海口 · 机动", "hotelDay": 12, "scenic": [], "parking": [], "foods": [], "supplies": [], "rainSpots": [], "spots": []}, {"day": 15, "date": "1月16日 周六", "route": "海口市区 → 海口站北侧停车场还车 → 海口站乘火车", "drive": "骑楼老街至海口站北侧约24公里，排40～60分钟，高峰或加油另留时间", "morning": "按票面开车时间倒推出门：当天导航车程、加油以外，建议至少在列车开车前90分钟抵达北侧停车场。早班车不安排早茶。", "afternoon": "按车次安排：在神州租车海口火车站自助点按订单验车、交钥匙、搬行李（约30分钟），再步行到海口站安检候车。不是海口东站。", "sunset": "按票面车次从海口站乘火车返程。", "meals": "早/午：按车次用餐，早班车提前打包。", "bring": "规划日期为1月16日，以实际火车票和租车订单为准。按订单确认还车车位、验车 / 钥匙交接、油量及停车费结算规则；如需满油，先加油并拍照留底。", "rain": "雨天提早出门，手信前一晚买好，直接还车进站。", "stay": "返程", "city": "海口 · 返程", "hotelDay": 12, "scenic": [], "parking": [], "foods": [], "supplies": [], "rainSpots": [], "spots": [{"day": 15, "type": "还车点", "name": "神州租车（海口火车站自助点）", "addr": "海口市秀英区粤海大道海口火车站北侧停车场", "lat": 20.028343, "lng": 110.16257, "note": "十五天方案计划1月16日在海口站乘火车，日期以票面为准。建议列车发车前至少90分钟抵达站北侧还车点，按订单确认专属车位、验车及钥匙交接；再步行进站、安检候车。不是海口东站，也不是秀英站。", "id": 105, "amap_nav_url": "https://uri.amap.com/navigation?to=110.16257%2C20.028343%2C%E7%A5%9E%E5%B7%9E%E7%A7%9F%E8%BD%A6%EF%BC%88%E6%B5%B7%E5%8F%A3%E7%81%AB%E8%BD%A6%E7%AB%99%E8%87%AA%E5%8A%A9%E7%82%B9%EF%BC%89&mode=car&coordinate=gaode&callnative=1", "tel": "17898971879", "source_url": "https://service.zuche.com/city/search.do?enName=haikou", "source_label": "神州官网网点查询（2026-12-09）"}]}];
const SCENIC_GUIDES = [{"name": "大小洞天旅游区", "day": "Day 1 (1/2)", "duration": "2.5～3 小时", "ticket": "门票免费（需实名预约），景区观光车约 ¥28/人（强烈建议购买）。", "wheelchair": "景区主路较平缓，礁石拍照点不要让老人攀爬。", "route_steps": ["景区大门", "乘观光车", "南山不老松/小洞天", "海边椰林步道", "灯塔/天空之门远观", "乘车出园看日落"], "tips": "建议 15:00 后入园避开暴晒，全程坐观光车到海边平地散步拍照，18:10 左右顺便看崖州湾日落。", "lat": 18.305968, "lng": 109.155969, "miniapp": "三亚大小洞天旅游区", "parking_ids": ["dongtian"], "intro": "三亚西南海岸 5A 山海景区，以海蚀奇石、摩崖石刻、道教文化与崖州湾海景闻名；中午顺路可先逛崖城老街旁的崖州古城（免费免预约）。", "booking": "官网列有“0元购入园”，出行前在大小洞天官网（sanyapark.com）或“三亚大小洞天旅游区”公众号实名领0元票；观光车约¥28/人另购。"}, {"name": "南山文化旅游区", "day": "Day 2 (1/3)", "duration": "4～5 小时", "ticket": "成人约 ¥129～145（含观光车套票约 ¥159）；65岁以上老人凭身份证免首道门票，观光车约 ¥30 另购。", "wheelchair": "游客中心可免费租借轮椅（押身份证/少量押金），主干道平缓。", "route_steps": ["不二法门入口", "乘观光车", "海上观音广场(核心)", "缘起楼素斋(午餐)", "南山寺/三十三观音堂", "乘车返出口"], "tips": "园区单程超 4 公里，带老人**务必买观光车票**！核心只下「海上观音」和「南山寺」两站即可，长寿谷等偏远站可跳过，午饭直接在缘起楼解决。", "lat": 18.298438, "lng": 109.210668, "miniapp": "海南南山文化旅游", "parking_ids": ["nanshan"], "intro": "以108米海上观音圣像、南山寺及热带佛教园林著称的大型 5A 景区，园区辽阔需留大半天。", "booking": "建议提前通过南山官网（nanshan.com）或官方微信公众号“海南南山旅游”购票，按上午/下午票面时段刷购票人二代身份证入园。"}, {"name": "西岛海洋文化旅游区（备选）", "day": "Day 3 (1/4)", "duration": "4～5 小时", "ticket": "成人门船票约 ¥98；老人优惠以当天窗口为准（船票一般需另付），岛上观光车必买。", "wheelchair": "上下渡船需走跳板，轮椅较不便；晕船或大风浪直接取消。", "route_steps": ["肖旗港游客中心", "乘渡船(约15分)", "西岛渔村(逛吃)", "乘环岛观光车", "牛王岭观景(量力)", "15:30前乘船离岛"], "tips": "导航务必搜「西岛游客中心/肖旗港」而非海上西岛。**自带面包水果和水**，不参加水上刺激项目，15:30 前坐船离岛避开返程排队。", "lat": 18.29168, "lng": 109.368977, "miniapp": "三亚西岛海洋文化旅游区", "parking_ids": ["west-island"], "intro": "肖旗港乘船15分钟登岛的珊瑚老渔村与牛王岭海岛景观，与天涯海角、天涯镇同在三亚西段5公里滨海线上。", "booking": "需实名购买门船票，在西岛官网（syxidao.com）或官方小程序/正规平台提前1小时下单；出发前先核对风浪与航班。"}, {"name": "天涯海角游览区 & 天涯镇（顺路串联）", "day": "Day 3 (1/4)", "duration": "3～3.5 小时", "intro": "两处相距仅5分钟车程：天涯海角是三亚经典5A滨海石刻地标，天涯镇是紧邻其西侧的蓝白海边渔村小镇，同线安排最省力。", "booking": "天涯海角免门票但须实名领0元票（关注“天涯海角游览区”微信公众号点“0元门票”，70岁以上刷身份证直入）；天涯镇免费免预约。", "ticket": "天涯海角0元票（观光车另购）；天涯镇免费开放。", "wheelchair": "天涯海角园内平坦可乘观光车；天涯镇主街较平缓，临海小巷略窄慢行即可。", "route_steps": ["14:30 天涯海角2号停车场", "乘观光车看天涯石/海角石", "16:30 顺路开5分赴天涯镇", "逛蓝白海边小巷", "18:10 海边喝茶看日落"], "tips": "若当天上午上了西岛，下午下岛后视老人体力直接去天涯镇看日落即可，不必贪多连刷三个点。", "lat": 18.294, "lng": 109.3502, "miniapp": "天涯海角游览区", "parking_ids": ["tianya-haijiao", "tianya"]}, {"name": "鹿回头风景区", "day": "Day 4 (1/5)", "duration": "1.5～2 小时", "ticket": "门票免费（需提前公众号实名预约，每日限流），往返观光车约 ¥28/人。", "wheelchair": "山顶观景台平缓，上下山务必坐观光车。", "route_steps": ["山脚游客中心", "乘观光车上山(10分)", "鹿回头雕塑", "三亚湾全景日落台", "等待18:30城市亮灯", "乘车下山赴亚龙湾"], "tips": "16:30 上山最佳，一次看清白天海湾、18:10 日落和 18:30 亮灯夜景。注意山顶风大，给老人多带一件防风外套。", "lat": 18.225499, "lng": 109.502527, "miniapp": "鹿回头风景区", "parking_ids": ["luhuitou"], "intro": "三亚半岛山顶观景地标，270°俯瞰三亚湾日落与城市亮灯夜景；距半山半岛帆船港仅5分钟车程，极适合下午串联。", "booking": "门票免费但需实名领0元票，出行前在鹿回头官网或“鹿回头风景区”公众号/小程序办理并购往返观光车票（约¥28/人）；咨询 0898-88213740。"}, {"name": "海南疍家博物馆 & 新村港（顺路串联）", "day": "Day 7 (1/8 周五)", "duration": "2～2.5 小时", "intro": "全国首座以疍家文化为主题的综合博物馆（外形似“疍家帽”），紧邻新村港实景渔排，人文展馆+港湾实景+陵水酸粉无缝衔接。", "booking": "免费参观但须实名预约！在“海南疍家博物馆”微信公众号底部菜单/小程序预约，凭二维码或身份证入馆（周一闭馆，Day 7周五正常开放）；咨询 0898-83363118。", "ticket": "博物馆免费（实名预约）；新村港/镇区免费开放。", "wheelchair": "全馆室内恒温、主展区集中在1～2层，步行距离短，老人极舒适，雨天完全不受影响。", "route_steps": ["停馆区停车场", "刷身份证/预约码入馆", "逛疍家历史与民俗主展厅", "出馆顺路看新村港渔排", "镇上吃免辣陵水酸粉"], "tips": "先看博物馆再看新村港渔排，老人对疍家水上生活更有共鸣；馆内空调凉，随身带件薄外套。", "lat": 18.417224, "lng": 109.979375, "miniapp": "海南疍家博物馆", "parking_ids": ["tanka-museum", "xincun"]}, {"name": "兴隆热带植物园", "day": "Day 9 (1/10)", "duration": "2～3 小时", "ticket": "成人约 ¥50，观光车约 ¥20；65岁以上公办优惠以现场为准。", "wheelchair": "园内绿荫多、道路基本平缓，雨后红土微滑注意防滑。", "route_steps": ["正门入园", "乘观光车环线", "奇花异草/见血封喉", "咖啡与可可种植区", "品饮区免费喝咖啡可可", "出园赴石梅湾"], "tips": "非常受老人欢迎的轻松景区！一路树荫遮阳不晒，终点还能免费品尝兴隆咖啡、可可和香兰茶。", "lat": 18.733095, "lng": 110.196438, "miniapp": "兴隆热带植物园", "parking_ids": ["xinglong"], "intro": "集中展示热带经济作物、香料、可可与咖啡的科普园林，绿荫充足；同在兴隆镇仅5分钟车程处还有归侨风情的兴隆巴厘村。", "booking": "购票前往即可，旺日建议提前线上预订；可在兴隆热带植物园官网（xlrdzwy.com）“预订服务”或主流平台购票，咨询 0898-62554410。"}, {"name": "中国（海南）南海博物馆", "day": "Day 11 (1/12 周二)", "duration": "2.5～3 小时", "ticket": "免费参观，预约与开放时间以馆方最新公告为准。常规周二至周日开放，周一闭馆（法定节假日除外）；1月12日为周二。", "wheelchair": "国家一级博物馆，全馆室内恒温、直梯扶梯齐全，游客中心可免费借轮椅。", "route_steps": ["一楼大厅安检", "南海人文历史展厅", "南海自然生态标本", "出水文物/沉船展厅", "休息区歇脚", "开车5分赴潭门午餐"], "tips": "官网列常规开放时间9:30—17:30、17:00停止入馆；2027年具体开放及预约安排请提前致电0898-62605666确认。馆内空调偏凉，给老人带薄开衫。", "lat": 19.227697, "lng": 110.606434, "miniapp": "中国海南南海博物馆", "parking_ids": ["south-sea"], "intro": "国家一级综合博物馆，展示南海历史、海上丝路、出水沉船文物与海洋生态，全室内恒温有电梯。", "booking": "免费参观但需提前实名预约！在官网（nanhaimuseum.org/cgyy）或微信公众号“中国南海博物馆”菜单“参观导览—门票预约”办理；咨询 0898-62605666（周一闭馆，Day 11周二开放）。"}, {"name": "海口骑楼老街 & 云洞日落", "day": "Day 12～13", "duration": "各 2 小时", "ticket": "均免费开放（云洞图书馆入室内需预约，外部海边步道看日落免预约）。", "wheelchair": "全程平地无台阶，骑楼连廊可遮阳挡雨，轮椅推行极友好。", "route_steps": ["Day12 17:30 云洞/世纪公园", "看18:05日落+世纪大桥亮灯", "Day13 15:30 骑楼中山路", "向北步行3分打卡海口钟楼", "水巷口吃辣汤饭/买手信"], "tips": "把老街和云洞分成两天傍晚走，既能看海口最美日落，又能慢慢逛南洋建筑吃小吃，完全不累。", "lat": 20.042682, "lng": 110.342036, "miniapp": "海口云洞图书馆 / 骑楼老街", "parking_ids": ["century", "qilou"], "intro": "云洞图书馆与世纪公园看海口湾最美日落；骑楼老街融合南洋与琼北建筑，向北步行3分钟即达百年红砖海口钟楼。", "booking": "户外步道、骑楼老街与海口钟楼外景均免费免预约；若进入云洞图书馆室内，需提前通过“海口云洞图书馆”公众号/小程序实名预约。"}, {"name": "文昌孔庙 & 文南老街（零挪车串联）", "day": "Day 12 (1/13)", "duration": "2～2.5 小时", "intro": "文昌孔庙（海南第一庙，全国唯一不开南大门的古孔庙）距文南老街仅约250米，停一次车即可步行串联古建、骑楼、老爸茶与白切文昌鸡。", "booking": "均无需提前预约；文昌孔庙现场或OTA购票（成人参考约¥13～15，08:30～18:00），文南老街免费开放。", "ticket": "文昌孔庙约¥13～15（老人优待以现场为准）；文南老街免费。", "wheelchair": "孔庙庭院与文南老街均为平地，老街骑楼连廊可遮阳挡雨，轮椅与老人慢走都很友好。", "route_steps": ["停文南老街西北侧停车场", "步行3分逛文昌孔庙", "步行回文南老街骑楼", "喝老爸茶歇脚", "午饭吃白切文昌鸡配鸡油饭"], "tips": "如需顺路体验航天或椰林，午饭后可二选一前往龙楼片区的【文昌航天科普中心】（全室内免预约）或【东郊椰林】。", "lat": 19.617297, "lng": 110.753529, "miniapp": "文昌孔庙 / 文南老街", "parking_ids": ["wennan", "wenchang-space"]}, {"name": "雷琼海口火山群世界地质公园", "day": "Day 13 (1/14)", "duration": "2～3 小时", "ticket": "成人约 ¥54，观光车约 ¥20；65岁以上老人凭身份证免首道门票。", "wheelchair": "主步道可走，但核心马鞍岭火山口有较多火山石台阶，老人量力而行。", "route_steps": ["景区入口", "乘观光车", "火山科普馆(室内)", "火山石古民居", "马鞍岭观景台(量力)", "乘车出园"], "tips": "不要强求老人爬完马鞍岭所有石阶，走到半山观景台即可远眺；如遇下雨直接替换为全室内的【海南省博物馆】。", "lat": 19.927625, "lng": 110.221197, "miniapp": "海口火山口公园", "parking_ids": ["volcano"], "intro": "万年前喷发形成的休眠火山群与熔岩隧道，可看马鞍岭火山口、火山科普馆与玄武岩古民居。", "booking": "需购景区门票，可通过雷琼地质公园官网或官方微信公众号“海南火山口公园”在线购票，也可现场购票；65岁以上老人凭身份证免首道门票。"}, {"name": "海南省博物馆 & 五公祠（文化/雨天线）", "day": "Day 13 (1/14 备选)", "duration": "3～3.5 小时", "intro": "两馆同在海口琼山国兴—海府片区，相距仅5分钟车程：省博展示海南历史与黎苗非遗，五公祠（海南第一楼，2026年修缮重开）纪念苏东坡等五公。", "booking": "海南省博物馆免费但需实名预约（“海南省博物馆”公众号或 ticket.hnswb.net，周一闭馆）；五公祠散客免预约，现场窗口购票（日场参考¥17，70岁以上免票）。", "ticket": "省博免费；五公祠成人约¥17、优待¥12、70岁以上免票。", "wheelchair": "省博全室内恒温有直梯且配免费室外停车场；五公祠园林基本平缓，适合替代火山口爬台阶。", "route_steps": ["停海南省博物馆室外免费车场", "参观海南历史与黎苗非遗馆", "开车5分赴五公祠地下车库", "慢逛海南第一楼园林", "回市区午休再逛骑楼"], "tips": "如果Day 13下雨或老人不想爬火山口石阶，强烈推荐直接切换这条轻松高质的海口文化线！", "lat": 20.006694, "lng": 110.359761, "miniapp": "海南省博物馆 / 海口市五公祠景区", "parking_ids": ["hainan-museum", "wugong-temple"]}];
const PARKING_TABLE = [
  {
    "id": "yazhou-ancient",
    "point_ids": [
      107
    ],
    "days": [
      1
    ],
    "day": "Day 1",
    "spot": "崖州古城（文明门 / 崖城学宫，顺路）",
    "park": "崖州古城文明门周边停车场（选点确认）",
    "city": "三亚",
    "addr": "三亚市崖州区崖城村崖保路（G225）文明门南侧周边",
    "fee": "现行收费待确认，以现场公示为准",
    "status": "古城位置已查；车行入口待选点确认",
    "tip": "距吃港门粉的崖城老街仅约1公里；车停文明门外正规停车位后步行进古城，勿驶入古城窄巷。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B038300GWH"
      }
    ],
    "checked": "2026-12-12",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E5%B4%96%E5%B7%9E%E5%8F%A4%E5%9F%8E%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "停车场地图点位可查",
    "id": "dongtian",
    "point_ids": [
      2
    ],
    "days": [
      1
    ],
    "spot": "大小洞天 / 崖州湾日落（园内）",
    "park": "南山大小洞天旅游区停车场",
    "city": "三亚",
    "addr": "三亚市崖州区崖城镇南山大小洞天旅游区北侧",
    "lat": 18.30527,
    "lng": 109.156317,
    "tip": "优先在大小洞天园内海边看日落，不必再开车找崖州湾野停车位；若另去海滩，先向所住酒店确认停车入口。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B0FFL20M9A"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 1",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=109.156317%2C18.30527%2C%E5%8D%97%E5%B1%B1%E5%A4%A7%E5%B0%8F%E6%B4%9E%E5%A4%A9%E6%97%85%E6%B8%B8%E5%8C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "需在高德选点核对车行入口",
    "id": "garden",
    "point_ids": [
      4,
      5
    ],
    "days": [
      1
    ],
    "spot": "崖州招商花园里（雨天 / 补给）",
    "park": "崖州招商花园里地下停车场",
    "city": "三亚",
    "addr": "三亚市崖州区创意路9号招商花园里商业区",
    "tip": "按现场车库入口标识进入；酒店住客的停车权益不能直接当作商场访客免费政策。",
    "sources": [
      {
        "label": "同址馨乐庭酒店资料",
        "url": "https://hotels.ctrip.com/hotels/detail/?hotelId=120745448&checkIn=2027-01-02&checkOut=2027-01-03"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 1",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E5%B4%96%E5%B7%9E%E6%8B%9B%E5%95%86%E8%8A%B1%E5%9B%AD%E9%87%8C%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "停车场地图点位可查",
    "id": "nanshan",
    "point_ids": [
      13,
      15
    ],
    "days": [
      2
    ],
    "spot": "南山文化旅游区（含观音 / 南山寺 / 素斋）",
    "park": "三亚南山文化旅游区接驳停车场",
    "city": "三亚",
    "addr": "三亚市崖州区如意大道、南山景区大门G225国道南侧停车片区",
    "lat": 18.305348,
    "lng": 109.209286,
    "tip": "按现场分流进入P1—P5自驾停车区，再免费乘接驳车到游客中心；免费的是接驳车，不代表停车免费。不要直接开到不二法门。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B0LKL58OJ0"
      },
      {
        "label": "三亚旅文局停车分流通告",
        "url": "https://lwj.sanya.gov.cn/wljsite/gzdt/202505/099bd94c89ae4c97a011fafbd7a1bebd.shtml"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 2",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=109.209286%2C18.305348%2C%E4%B8%89%E4%BA%9A%E5%8D%97%E5%B1%B1%E6%96%87%E5%8C%96%E6%97%85%E6%B8%B8%E5%8C%BA%E6%8E%A5%E9%A9%B3%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "停车场地图点位可查",
    "id": "coconut",
    "point_ids": [
      14
    ],
    "days": [
      2
    ],
    "spot": "椰梦长廊（三亚湾）",
    "park": "椰梦长廊停车场",
    "city": "三亚",
    "addr": "三亚市天涯区三亚湾路116号椰梦长廊东南角",
    "lat": 18.272941,
    "lng": 109.478684,
    "tip": "停正规停车场后去海边；若酒店就在三亚湾，优先把车留在酒店步行过去。三亚湾路不可随意临停。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B0HGCUJCYN"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 2",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=109.478684%2C18.272941%2C%E6%A4%B0%E6%A2%A6%E9%95%BF%E5%BB%8A%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "需在高德选点核对车行入口",
    "id": "west-island",
    "point_ids": [
      24
    ],
    "days": [
      3
    ],
    "spot": "西岛（备选）",
    "park": "肖旗港码头停车场",
    "city": "三亚",
    "addr": "三亚市天涯区三亚湾路肖旗港码头，西岛景区陆地售票处旁",
    "tip": "在高德确认陆地码头停车场入口，不要选海上的“西岛景区”位置；停车后步行到售票处乘船。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B0K2YCK9SK"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 3",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E8%82%96%E6%97%97%E6%B8%AF%E7%A0%81%E5%A4%B4%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"
  },
  {
    "id": "tianya-haijiao",
    "point_ids": [
      108
    ],
    "days": [
      3
    ],
    "day": "Day 3",
    "spot": "天涯海角游览区（顺路主线）",
    "park": "天涯海角游览区2号停车场",
    "city": "三亚",
    "addr": "三亚市天涯区天涯海角游览区正对面自驾停车场（另设西门停车场近天涯镇）",
    "lat": 18.294874,
    "lng": 109.351734,
    "fee": "现行收费待确认，以现场公示为准",
    "status": "停车场地图点位可查",
    "tip": "优先停正对面2号停车场进主入口；若想逛完直接衔接天涯镇，也可留意西门停车场（环岛旅游公路与东三街交叉口西南100米，紧邻天涯镇）。",
    "sources": [
      {
        "label": "高德地点资料(2号)",
        "url": "https://ditu.amap.com/place/B0FFG9V7XO"
      },
      {
        "label": "高德地点资料(西门)",
        "url": "https://ditu.amap.com/place/B0JRTH16C1"
      }
    ],
    "checked": "2026-12-12",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=109.351734%2C18.294874%2C%E5%A4%A9%E6%B6%AF%E6%B5%B7%E8%A7%92%E6%B8%B8%E8%A7%88%E5%8C%BA2%E5%8F%B7%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "停车场地图点位可查",
    "id": "tianya",
    "point_ids": [
      25
    ],
    "days": [
      3
    ],
    "spot": "天涯镇（顺路日落）",
    "park": "天涯小镇停车场",
    "city": "三亚",
    "addr": "三亚市天涯区马岭街94号",
    "lat": 18.304167,
    "lng": 109.338537,
    "tip": "停车后步行进镇逛蓝白小巷看日落，勿驶入窄巷；距天涯海角2号停车场仅约5分钟车程。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B0J3ZMWDF8"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 3",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=109.338537%2C18.304167%2C%E5%A4%A9%E6%B6%AF%E5%B0%8F%E9%95%87%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "需在高德选点核对车行入口",
    "id": "hailv",
    "point_ids": [
      26
    ],
    "days": [
      3
    ],
    "spot": "三亚海旅免税城（雨天）",
    "park": "三亚海旅免税城停车场",
    "city": "三亚",
    "addr": "三亚市吉阳区迎宾路303号海旅免税城",
    "tip": "选择顾客车库入口；停车收费、免费时长和消费减免需向商场确认，不能沿用旧的“免费停车”说法。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B0G3JZ4K0X"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 3",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E4%B8%89%E4%BA%9A%E6%B5%B7%E6%97%85%E5%85%8D%E7%A8%8E%E5%9F%8E%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "需在高德选点核对车行入口",
    "id": "dadonghai",
    "point_ids": [
      27,
      30
    ],
    "days": [
      4
    ],
    "spot": "大东海 / 1号港湾城（雨天）",
    "park": "1号港湾城地下停车场",
    "city": "三亚",
    "addr": "三亚市吉阳区榆亚大道136号1号港湾城（大菠萝）",
    "tip": "在高德选择地下车库入口，吃饭后再步行去沙滩；消费减免以商场当日规则为准。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B0FFFH0BX0"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 4",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=1%E5%8F%B7%E6%B8%AF%E6%B9%BE%E5%9F%8E%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"
  },
  {
    "id": "serenity-marina",
    "point_ids": [
      109
    ],
    "days": [
      4
    ],
    "day": "Day 4",
    "spot": "三亚半山半岛帆船港（顺路）",
    "park": "半山半岛帆船港停车场（选点确认）",
    "city": "三亚",
    "addr": "三亚市吉阳区鹿回头路16号半山半岛帆船港入口周边",
    "fee": "现行收费待确认，以现场公示为准",
    "status": "港区与西南门位置可查；车行入口待选点确认",
    "tip": "距鹿回头山脚仅约5分钟车程；按高德选定港区停车入口停放，步行逛码头和海边栈道后直接上鹿回头看日落。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B03830MRL7"
      },
      {
        "label": "高德西南门资料",
        "url": "https://www.amap.com/place/B0LDTM4YPA"
      }
    ],
    "checked": "2026-12-12",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E5%8D%8A%E5%B1%B1%E5%8D%8A%E5%B2%9B%E5%B8%86%E8%88%B9%E6%B8%AF%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "需在高德选点核对车行入口",
    "id": "luhuitou",
    "point_ids": [
      28
    ],
    "days": [
      4
    ],
    "spot": "鹿回头风景区",
    "park": "鹿回头风景区停车场",
    "city": "三亚",
    "addr": "三亚市吉阳区鹿岭路鹿回头风景区山脚游客中心外",
    "tip": "先在高德核对山脚停车入口，再按现场单行标志行驶。“鹿回头广场停车场”在榆亚路滨河公园，并非山脚入口，不能混用。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B03830MO5N"
      },
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B0FFHYRYIE"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 4",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E9%B9%BF%E5%9B%9E%E5%A4%B4%E9%A3%8E%E6%99%AF%E5%8C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"
  },
  {
    "id": "rose-valley",
    "point_ids": [
      110
    ],
    "days": [
      5
    ],
    "day": "Day 5",
    "spot": "亚龙湾国际玫瑰谷（顺路可选）",
    "park": "亚龙湾国际玫瑰谷停车场（选点确认）",
    "city": "三亚",
    "addr": "三亚市吉阳区亚龙湾博后村博后北路9号景区正门外",
    "fee": "现行收费待确认，以现场公示为准",
    "status": "官方地址已核实；车行入口待选点确认",
    "tip": "位于博后村旁（不靠海边），距亚龙湾海滩约3公里；导航搜“亚龙湾国际玫瑰谷停车场”，勿仅搜“亚龙湾”。",
    "sources": [
      {
        "label": "亚龙湾度假区官网介绍",
        "url": "http://www.yalongbay.net/content/2023-06/27/content_614367.htm"
      }
    ],
    "checked": "2026-12-12",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E4%BA%9A%E9%BE%99%E6%B9%BE%E5%9B%BD%E9%99%85%E7%8E%AB%E7%91%B0%E8%B0%B7%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "停车场地图点位可查",
    "id": "yalong",
    "point_ids": [
      36
    ],
    "days": [
      5
    ],
    "spot": "亚龙湾海滩",
    "park": "亚龙湾中心广场沙滩停车场",
    "city": "三亚",
    "addr": "三亚市吉阳区龙海路与亚龙湾路交叉口东100米",
    "lat": 18.231465,
    "lng": 109.645969,
    "tip": "作为正规停车主选；官方说滨海世界公园免费开放、提供300个车位，并未明确承诺停车免费。海滩免费不等于停车免费。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B0MB3DFSCZ"
      },
      {
        "label": "亚龙湾度假区出行提醒",
        "url": "http://www.yalongbay.net/content/2026-02/14/content_631884.htm"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 5",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=109.645969%2C18.231465%2C%E4%BA%9A%E9%BE%99%E6%B9%BE%E4%B8%AD%E5%BF%83%E5%B9%BF%E5%9C%BA%E6%B2%99%E6%BB%A9%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"
  },
  {
    "fee": "你提供的免费停车线索；当前开放和免费均未核实",
    "status": "旧址有拆除 / 改造信息，不能保证可进入",
    "id": "cactus",
    "point_ids": [
      36
    ],
    "days": [
      5
    ],
    "spot": "亚龙湾仙人掌酒店旧址（免费线索）",
    "park": "凯莱仙人掌度假酒店旧址停车区域",
    "city": "三亚",
    "addr": "三亚市吉阳区亚龙湾国家旅游度假区，凯莱仙人掌度假酒店旧址（蝴蝶谷站附近）",
    "alternative": true,
    "nav_label": "查询旧址（先确认）",
    "tip": "保留线索但不作为默认停车点。出发前请酒店或亚龙湾旅游服务中心0898-88561671确认；围挡、施工或不开放就改用中心广场沙滩停车场，不进入废弃建筑。",
    "sources": [
      {
        "label": "酒店历史位置资料（非开放证明）",
        "url": "https://hotel.eztravel.com.tw/detail?CityName=sanya&CityID=43&HotelID=346766"
      },
      {
        "label": "2026年11月旧址土地变更报道",
        "url": "https://news.qq.com/rain/a/20261112A0BMMF00"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 5",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E5%87%AF%E8%8E%B1%E4%BB%99%E4%BA%BA%E6%8E%8C%E5%BA%A6%E5%81%87%E9%85%92%E5%BA%97&city=%E4%B8%89%E4%BA%9A&callnative=1",
    "search_keyword": "凯莱仙人掌度假酒店"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "入口 / 开放须确认",
    "id": "sun-bay",
    "point_ids": [
      37
    ],
    "days": [
      5
    ],
    "spot": "太阳湾公路（备选）",
    "park": "太阳湾停车场",
    "city": "三亚",
    "addr": "三亚市吉阳区太阳湾路，太阳湾停车场（须在高德核对当日开放入口）",
    "tip": "政府答复明确太阳湾路不设路边停车位，原画线位已移除；观景平台也不能当停车位。车位有限，高峰建议留车亚龙湾后打车，或直接取消，不为拍照临停。",
    "sources": [
      {
        "label": "吉阳区政府道路管理答复",
        "url": "https://jy.sanya.gov.cn/jyqsite/rdjy/202508/d356adfa643947e687fd0e4289e24cc9.shtml"
      },
      {
        "label": "亚龙湾度假区出行提醒",
        "url": "http://www.yalongbay.net/content/2026-02/14/content_631884.htm"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 5",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E5%A4%AA%E9%98%B3%E6%B9%BE%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "停车场地图点位可查",
    "id": "houhai",
    "point_ids": [
      38
    ],
    "days": [
      5
    ],
    "spot": "后海村外围（备选，不上蜈支洲岛）",
    "park": "蜈支洲岛旅游风景区生态停车场",
    "city": "三亚",
    "addr": "三亚市海棠区海棠湾镇106乡道，蜈支洲岛陆地码头 / 后海村外围",
    "lat": 18.270823,
    "lng": 109.725381,
    "tip": "先确认仅逛后海能否停车及开放入口；停在陆地外围步行进村，不要导航到海上的蜈支洲岛。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B0FFKKY7EV"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 5",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=109.725381%2C18.270823%2C%E8%9C%88%E6%94%AF%E6%B4%B2%E5%B2%9B%E6%97%85%E6%B8%B8%E9%A3%8E%E6%99%AF%E5%8C%BA%E7%94%9F%E6%80%81%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "需在高德选点核对车行入口",
    "id": "cdf",
    "point_ids": [
      41
    ],
    "days": [
      5,
      6
    ],
    "spot": "三亚国际免税城（海棠湾 / 雨天）",
    "park": "cdf三亚国际免税城AB区地下停车场",
    "city": "三亚",
    "addr": "三亚市海棠区海棠北路118号cdf三亚国际免税城AB区B1层",
    "tip": "选择顾客车库入口，不要误选物流停车场。未取得官方现行免费承诺，入场先看收费牌；与迎宾路海旅免税城是两家商场。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B0H6LCFL0B"
      },
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B0MG1ZSG2A"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 5 / Day 6",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=cdf%E4%B8%89%E4%BA%9A%E5%9B%BD%E9%99%85%E5%85%8D%E7%A8%8E%E5%9F%8EAB%E5%8C%BA%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "需在高德选点核对车行入口",
    "id": "haitang-square",
    "point_ids": [],
    "days": [
      6
    ],
    "spot": "海棠湾海边（可选）",
    "park": "海棠湾广场北侧停车场",
    "city": "三亚",
    "addr": "三亚市海棠区海棠湾广场北侧，海岸大道 / 海棠南路附近",
    "tip": "核对北侧停车场入口后再导航；海边只散步不下水，不把海边道路当免费停车位。",
    "sources": [
      {
        "label": "停车场位置资料",
        "url": "https://ditu.city8.com/sy/transport/81ftqd6c6wvwb2313c_address?map"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 6",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%B5%B7%E6%A3%A0%E6%B9%BE%E5%B9%BF%E5%9C%BA%E5%8C%97%E4%BE%A7%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "项目位置可查；入口 / 开放须确认",
    "id": "qingshui",
    "point_ids": [
      47
    ],
    "days": [
      6
    ],
    "spot": "清水湾海滩 / 自由灯塔外围",
    "park": "清水湾游艇码头停车场",
    "city": "陵水",
    "addr": "陵水黎族自治县清水湾大道，清水湾旅游度假区A09-2A区游艇码头",
    "tip": "政府有停车场改造规划资料，但不能据此保证当前免费开放。选好实际入口后按步行导航评估到海滩的距离；灯塔堤坝远且可能限流，老人可只看外围。",
    "sources": [
      {
        "label": "陵水县政府停车场项目公示",
        "url": "https://lingshui.hainan.gov.cn/xxgk_57512/0400/202502/t20250205_3811401.html"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 6",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%B8%85%E6%B0%B4%E6%B9%BE%E6%B8%B8%E8%89%87%E7%A0%81%E5%A4%B4%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E9%99%B5%E6%B0%B4&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "需在高德选点核对车行入口",
    "id": "yaduhui",
    "point_ids": [],
    "days": [
      6
    ],
    "spot": "清水湾雅都荟（雨天 / 用餐）",
    "park": "清水湾雅都荟商业街停车场",
    "city": "陵水",
    "addr": "陵水黎族自治县清水湾大道雅都荟商业街（岭海酒店所在商业区）",
    "tip": "这是商业街停车点，不是自由灯塔旁停车场；前往灯塔需重新评估车程和步行距离。",
    "sources": [
      {
        "label": "同址岭海酒店资料",
        "url": "https://hotels.ctrip.com/hotels/detail/?hotelId=129926205&checkIn=2027-01-07&checkOut=2027-01-08"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 6",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%B8%85%E6%B0%B4%E6%B9%BE%E9%9B%85%E9%83%BD%E8%8D%9F%E5%95%86%E4%B8%9A%E8%A1%97%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E9%99%B5%E6%B0%B4&callnative=1"
  },
  {
    "id": "tanka-museum",
    "point_ids": [
      111
    ],
    "days": [
      7
    ],
    "day": "Day 7",
    "spot": "海南疍家博物馆（顺路核心）",
    "park": "海南疍家博物馆停车场（选点确认）",
    "city": "陵水",
    "addr": "陵水黎族自治县新村镇疏港大道海南疍家博物馆院区/周边",
    "fee": "现行收费待确认，以现场公示为准",
    "status": "馆址高德点位可查；车行入口待选点确认",
    "tip": "紧邻新村港（距南湾猴岛生态停车场亦很近），先在高德确认馆区停车入口，参观完顺路吃陵水酸粉。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B0J1BUPSZA"
      },
      {
        "label": "博物馆官网",
        "url": "https://www.tankamuseum.com/"
      }
    ],
    "checked": "2026-12-12",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%B5%B7%E5%8D%97%E7%96%8D%E5%AE%B6%E5%8D%9A%E7%89%A9%E9%A6%86%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E9%99%B5%E6%B0%B4&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "停车场地图点位可查",
    "id": "xincun",
    "point_ids": [
      55,
      56
    ],
    "days": [
      7
    ],
    "spot": "新村港 / 新村镇",
    "park": "南湾猴岛生态旅游区生态停车场",
    "city": "陵水",
    "addr": "陵水黎族自治县新村镇望海大道1号，南湾猴岛生态旅游区陆地入口",
    "lat": 18.410301,
    "lng": 109.971295,
    "tip": "仅逛新村港、不上猴岛，先问停车场是否接待仅停车车辆；停车后步行游港，勿占渔港作业区。春节临时停车安排不能套用到1月8日。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B0329001GU"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 7",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=109.971295%2C18.410301%2C%E5%8D%97%E6%B9%BE%E7%8C%B4%E5%B2%9B%E7%94%9F%E6%80%81%E6%97%85%E6%B8%B8%E5%8C%BA%E7%94%9F%E6%80%81%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "第三方导航线索，入口 / 开放待确认",
    "id": "xiangshui",
    "point_ids": [
      121
    ],
    "days": [
      7,
      8
    ],
    "spot": "香水湾海滩（公共停车线索）",
    "park": "香水湾11号沙滩停车场",
    "city": "陵水",
    "addr": "陵水黎族自治县香水湾北段11号沙滩入口附近（具体车行入口待确认）",
    "tip": "11号沙滩是第三方停车线索，不是度假区标记所在车位。先在高德核对入口；未开放、车满或步行太远就跳过，不在弯道停车。",
    "sources": [
      {
        "label": "第三方滨海公路停车指引",
        "url": "https://chinagotrip.com/destinations/hainan/lingshui/attractions/xiangshui-bay-coastal-road"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 7 / Day 8",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E9%A6%99%E6%B0%B4%E6%B9%BE11%E5%8F%B7%E6%B2%99%E6%BB%A9%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E9%99%B5%E6%B0%B4&callnative=1"
  },
  {
    "fee": "官网明确：仅住店客人免费；非住客需先获准并询价",
    "status": "酒店官网停车政策",
    "id": "xiangshui-hotel",
    "point_ids": [
      121
    ],
    "days": [
      7,
      8
    ],
    "spot": "香水湾停车备选（有条件免费）",
    "park": "海南香水湾假日酒店室外停车场",
    "city": "陵水",
    "addr": "陵水黎族自治县香水湾大道1号",
    "alternative": true,
    "tip": "只有入住香水湾假日酒店才适用其住客免费政策；住其他酒店先问自己酒店的车位和收费，不要直接开进假日酒店。",
    "sources": [
      {
        "label": "IHG酒店官网停车说明",
        "url": "https://www.ihg.com.cn/holidayinn/hotels/cn/zh/lingshui/lqshx/hoteldetail/directions"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 7 / Day 8",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%B5%B7%E5%8D%97%E9%A6%99%E6%B0%B4%E6%B9%BE%E5%81%87%E6%97%A5%E9%85%92%E5%BA%97%E5%AE%A4%E5%A4%96%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E9%99%B5%E6%B0%B4&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "停车场地图点位可查",
    "id": "boundary-island",
    "point_ids": [
      61
    ],
    "days": [
      8
    ],
    "spot": "分界洲岛（备选）",
    "park": "分界洲岛景区1号停车场",
    "city": "陵水",
    "addr": "陵水黎族自治县东线高速公路牛岭出口，分界洲岛陆地码头附近",
    "lat": 18.587472,
    "lng": 110.179626,
    "tip": "车留在陆地停车场，再步行到码头；不要把海岛或岛上游客中心作为自驾目的地。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B0FFFINUVB"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 8",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=110.179626%2C18.587472%2C%E5%88%86%E7%95%8C%E6%B4%B2%E5%B2%9B%E6%99%AF%E5%8C%BA1%E5%8F%B7%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"
  },
  {
    "id": "riyue-bay",
    "point_ids": [
      112
    ],
    "days": [
      8
    ],
    "day": "Day 8",
    "spot": "日月湾椰林海滨公路（顺路观景）",
    "park": "日月湾海门游览区停车点",
    "city": "万宁",
    "addr": "万宁市日月湾海门游览区西南角",
    "lat": 18.626382,
    "lng": 110.215398,
    "fee": "现行收费待确认，以现场公示为准",
    "status": "停车场地图点位可查",
    "tip": "顺路短停看椰林海浪请停正规停车点，严禁在沿海公路弯道或行车道临时停车拍照。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B0H1HSSJ3E"
      }
    ],
    "checked": "2026-12-12",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=110.215398%2C18.626382%2C%E6%97%A5%E6%9C%88%E6%B9%BE%E6%B5%B7%E9%97%A8%E6%B8%B8%E8%A7%88%E5%8C%BA%E5%81%9C%E8%BD%A6%E7%82%B9&mode=car&coordinate=gaode&callnative=1"
  },
  {
    "id": "bali-village",
    "point_ids": [
      113
    ],
    "days": [
      9
    ],
    "day": "Day 9",
    "spot": "兴隆巴厘村（顺路可选）",
    "park": "兴隆巴厘村景区停车场（选点确认）",
    "city": "万宁",
    "addr": "万宁市兴隆华侨农场工业大道合口旅游区1号景区入口外",
    "fee": "现行收费待确认，以现场公示为准（攻略曾提及约¥5/次）",
    "status": "景区高德点位可查；车行入口待选点确认",
    "tip": "距兴隆镇老爸茶和热带植物园仅约5分钟车程，按高德确认景区入口停车场停放。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B076A0030S"
      }
    ],
    "checked": "2026-12-12",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E5%B7%B4%E5%8E%98%E6%9D%91%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%87%E5%AE%81&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "停车场地图点位可查",
    "id": "xinglong",
    "point_ids": [
      69
    ],
    "days": [
      9
    ],
    "spot": "兴隆热带植物园",
    "park": "兴隆热带植物园停车场",
    "city": "万宁",
    "addr": "万宁市兴隆镇兴隆热带植物园入口停车区",
    "lat": 18.732825,
    "lng": 110.199322,
    "tip": "导航到停车场而不是植物园内部；未查到长期免费停车承诺，勿把免费咖啡品尝当成停车免费。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B076A0LQI8"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 9",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=110.199322%2C18.732825%2C%E5%85%B4%E9%9A%86%E7%83%AD%E5%B8%A6%E6%A4%8D%E7%89%A9%E5%9B%AD%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"
  },
  {
    "fee": "公告转述：20分钟内免费；首小时¥10，其后¥5/小时，24小时封顶¥80",
    "status": "2026-11-20起调价报道，仍须核对现场价",
    "id": "shimei",
    "point_ids": [
      70,
      71,
      72
    ],
    "days": [
      8,
      9
    ],
    "spot": "石梅湾海滩 / 凤凰九里书屋 / 九里商业街",
    "park": "石梅湾文化海湾停车场",
    "city": "万宁",
    "addr": "万宁市石梅湾旅游度假区滨海路文化海湾停车场",
    "tip": "不是原来的“¥5～10/次”。商业街和海边书屋不一定靠同一入口，按实际步行导航选车位，不承诺步行3分钟。",
    "sources": [
      {
        "label": "2026年10月停车调价公告转述",
        "url": "https://feng.ifeng.com/c/8xTnlMfGngl"
      },
      {
        "label": "海南旅文厅文化海湾开放报道",
        "url": "https://lwt.hainan.gov.cn/ywdt/sxkx/202606/t20260627_4100576.html"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 8 / Day 9",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E7%9F%B3%E6%A2%85%E6%B9%BE%E6%96%87%E5%8C%96%E6%B5%B7%E6%B9%BE%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%87%E5%AE%81&callnative=1"
  },
  {
    "id": "qiaohai-ranch",
    "point_ids": [
      114
    ],
    "days": [
      10
    ],
    "day": "Day 10",
    "spot": "桥海牧场（顺路可选）",
    "park": "桥海村 / 桥海牧场村口停车点（选点确认）",
    "city": "万宁",
    "addr": "万宁市礼纪镇桥海村牧场入口外",
    "fee": "现行收费待确认，以现场公示为准",
    "status": "村道较窄，入口 / 车位以现场引导为准",
    "tip": "距石梅湾仅约10～15分钟车程；停在村口规范停车区后步行进草甸，勿占窄村道，雨后泥泞直接跳过。",
    "sources": [
      {
        "label": "高德同村点位参考",
        "url": "https://www.amap.com/place/B0K2ACWX57"
      }
    ],
    "checked": "2026-12-12",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%A1%A5%E6%B5%B7%E7%89%A7%E5%9C%BA%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%87%E5%AE%81&callnative=1"
  },
  {
    "id": "shenzhou-lighthouse",
    "point_ids": [
      115
    ],
    "days": [
      10
    ],
    "day": "Day 10",
    "spot": "神州半岛灯塔（顺路备选）",
    "park": "神州半岛旅游度假区停车场",
    "city": "万宁",
    "addr": "万宁市东澳镇神州半岛旅游度假区内西侧（北侧另有风豪大桥停车场）",
    "lat": 18.67372,
    "lng": 110.350942,
    "fee": "现行收费待确认，以现场公示为准",
    "status": "停车场地图点位可查",
    "tip": "车停度假区正规停车场后，老人建议乘景区观光车或在海滩远观灯塔，不强求徒步走完长海堤。",
    "sources": [
      {
        "label": "高德地点资料(西侧)",
        "url": "https://www.amap.com/place/B0H22HIYJL"
      },
      {
        "label": "高德地点资料(风豪大桥)",
        "url": "https://www.amap.com/place/B076A0LPW1"
      }
    ],
    "checked": "2026-12-12",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=110.350942%2C18.67372%2C%E7%A5%9E%E5%B7%9E%E5%8D%8A%E5%B2%9B%E6%97%85%E6%B8%B8%E5%BA%A6%E5%81%87%E5%8C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"
  },
  {
    "id": "cai-mansion",
    "point_ids": [
      116
    ],
    "days": [
      10
    ],
    "day": "Day 10",
    "spot": "蔡家宅（留客村，顺路）",
    "park": "留客村 / 蔡家宅村口停车场（选点确认）",
    "city": "琼海",
    "addr": "琼海市博鳌镇留客村8号八方留客村口停车区",
    "fee": "现行收费待确认，以现场公示为准（曾有约¥10/次或限时免费反馈）",
    "status": "宅址高德点位可查；车行入口待选点确认",
    "tip": "万宁去博鳌顺路拐入，距博鳌镇约15分钟；车停村口后步行或乘电瓶车进蔡家宅，勿驶入村内窄巷。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B07660LNGZ"
      }
    ],
    "checked": "2026-12-12",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E8%94%A1%E5%AE%B6%E5%AE%85%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E7%90%BC%E6%B5%B7&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "停车场地图点位可查",
    "id": "boao-town",
    "point_ids": [
      78,
      79
    ],
    "days": [
      10
    ],
    "spot": "博鳌镇 / 海的故事",
    "park": "海的故事地上停车场",
    "city": "琼海",
    "addr": "琼海市博鳌镇听海路与玉带路交叉口南40米",
    "lat": 19.164015,
    "lng": 110.591417,
    "tip": "适合海边和镇区慢逛；这是镇内停车点，不是东屿岛永久会址停车场。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B0FFISG19D"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 10",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=110.591417%2C19.164015%2C%E6%B5%B7%E7%9A%84%E6%95%85%E4%BA%8B%E5%9C%B0%E4%B8%8A%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "停车场地图点位可查",
    "id": "boao-forum",
    "point_ids": [
      78
    ],
    "days": [
      10
    ],
    "spot": "博鳌永久会址 / 玉带滩乘船（备选）",
    "park": "博鳌亚洲论坛永久会址景区西门停车场",
    "city": "琼海",
    "addr": "琼海市博鳌镇东屿岛迎宾路，永久会址景区西门",
    "lat": 19.133135,
    "lng": 110.560928,
    "alternative": true,
    "tip": "只有决定去永久会址才导航这里；玉带滩不能直接开车上去，需先向景区确认当天售票和乘船码头，再决定是否买船票。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B0766003RO"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 10",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=110.560928%2C19.133135%2C%E5%8D%9A%E9%B3%8C%E4%BA%9A%E6%B4%B2%E8%AE%BA%E5%9D%9B%E6%B0%B8%E4%B9%85%E4%BC%9A%E5%9D%80%E6%99%AF%E5%8C%BA%E8%A5%BF%E9%97%A8%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"
  },
  {
    "fee": "游客资料称免费；官网仅确认北区可停车，未明示长期免收费",
    "status": "免费线索，出发前向馆方确认",
    "id": "south-sea",
    "point_ids": [
      84
    ],
    "days": [
      11
    ],
    "spot": "中国（海南）南海博物馆",
    "park": "中国（海南）南海博物馆北区停车场",
    "city": "琼海",
    "addr": "琼海市潭门镇博物馆路1号，博物馆北区车辆停泊处",
    "tip": "先确认北区入口和当日停车规则；咨询0898-62605666。免费入馆与免费停车分开核对。",
    "sources": [
      {
        "label": "博物馆官网其它服务",
        "url": "http://www.nanhaimuseum.org/qtfw"
      },
      {
        "label": "2026年游客停车资料",
        "url": "https://post.smzdm.com/p/aggm76m6/"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 11",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E4%B8%AD%E5%9B%BD%EF%BC%88%E6%B5%B7%E5%8D%97%EF%BC%89%E5%8D%97%E6%B5%B7%E5%8D%9A%E7%89%A9%E9%A6%86%E5%8C%97%E5%8C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E7%90%BC%E6%B5%B7&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "渔港位置已查；停车场入口未核实",
    "id": "tanmen",
    "point_ids": [
      85
    ],
    "days": [
      11
    ],
    "spot": "潭门渔港（午餐 / 看港）",
    "park": "潭门中心渔港周边停车场（选点确认）",
    "city": "琼海",
    "addr": "琼海市潭门镇富港街96号正对面中心渔港周边",
    "tip": "链接按渔港位置查周边停车场，不直接导航进作业码头。用餐前也可向所选餐馆确认自有车位。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B07660LN7D"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 11",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%BD%AD%E9%97%A8%E4%B8%AD%E5%BF%83%E6%B8%94%E6%B8%AF%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E7%90%BC%E6%B5%B7&callnative=1",
    "search_keyword": "潭门中心渔港 停车场"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "停车场地图点位可查",
    "id": "wennan",
    "point_ids": [
      91,
      94,
      117
    ],
    "days": [
      12
    ],
    "spot": "文南老街 / 文昌孔庙（步行串联）",
    "park": "文南老街西北侧地上停车场",
    "city": "文昌",
    "addr": "文昌市沿江西路与文东里交叉口西北160米",
    "lat": 19.615925,
    "lng": 110.752075,
    "tip": "停一次车即可步行3～5分钟无缝连逛文昌孔庙（文东里20号）与文南老街，无需二次挪车；入场看收费公示。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B0LKBXVNXD"
      },
      {
        "label": "文昌孔庙资料",
        "url": "https://ditu.amap.com/place/B07650044O"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 12",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=110.752075%2C19.615925%2C%E6%96%87%E5%8D%97%E8%80%81%E8%A1%97%E8%A5%BF%E5%8C%97%E4%BE%A7%E5%9C%B0%E4%B8%8A%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "需在高德选点核对车行入口",
    "id": "century",
    "point_ids": [
      92
    ],
    "days": [
      12
    ],
    "spot": "云洞图书馆 / 世纪公园",
    "park": "世纪公园1号停车场",
    "city": "海口",
    "addr": "海口市龙华区世纪公园南侧，世纪公园路附近",
    "tip": "在高德确认1号停车场车行入口；停好再按步行路线到云洞。华彩海口湾在桥另一侧，不能当作步行5分钟的同址备选。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B03820OYFW"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 12",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E4%B8%96%E7%BA%AA%E5%85%AC%E5%9B%AD1%E5%8F%B7%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%B5%B7%E5%8F%A3&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "酒店有停车设施；非住客接待 / 入口待确认",
    "id": "coconut-grove",
    "point_ids": [
      93
    ],
    "days": [
      12
    ],
    "spot": "东郊椰林（备选）",
    "park": "东郊椰林百莱玛度假村停车场",
    "city": "文昌",
    "addr": "文昌市东郊镇椰林湾路东郊椰林风景区内，百莱玛度假村",
    "tip": "先询问是否接待非住客及收费，不把酒店停车当免费公共停车；若不接待则使用所订酒店或现场明确开放的正规车位，不占村道。",
    "sources": [
      {
        "label": "同址住宿停车设施资料",
        "url": "https://hotels.ctrip.com/hotels/108702995.html"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 12",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E4%B8%9C%E9%83%8A%E6%A4%B0%E6%9E%97%E7%99%BE%E8%8E%B1%E7%8E%9B%E5%BA%A6%E5%81%87%E6%9D%91%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%96%87%E6%98%8C&callnative=1"
  },
  {
    "id": "wenchang-space",
    "point_ids": [
      118
    ],
    "days": [
      12
    ],
    "day": "Day 12",
    "spot": "文昌航天科普中心（龙楼备选）",
    "park": "文昌航天科普中心停车场（选点确认）",
    "city": "文昌",
    "addr": "文昌市龙楼镇航天大道东侧游客到访中心外",
    "fee": "现行收费待确认，以现场公示为准（多篇游记提及配免费大型停车场，仍以到场公示为准）",
    "status": "场馆高德点位可查；车行入口待选点确认",
    "tip": "与东郊椰林/铜鼓岭同在龙楼片区，按高德确认游客到访中心车行入口；勿混淆文昌市区的“文昌市航天科普馆”。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B0FFHOJHZ9"
      }
    ],
    "checked": "2026-12-12",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%96%87%E6%98%8C%E8%88%AA%E5%A4%A9%E7%A7%91%E6%99%AE%E4%B8%AD%E5%BF%83%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%96%87%E6%98%8C&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "停车导航资料；车行入口待选点确认",
    "id": "tongguling",
    "point_ids": [],
    "days": [
      12
    ],
    "spot": "铜鼓岭（仅保留备选，不增加必去行程）",
    "park": "海南铜鼓岭景区停车场",
    "city": "文昌",
    "addr": "文昌市龙楼镇S316铜鼓岭景区游客中心停车区",
    "tip": "先在高德确认景区停车场入口，不直接导航山顶；老人不想爬坡就跳过，不改变原路线安排。",
    "sources": [
      {
        "label": "停车交通资料（非官方）",
        "url": "https://wenku.baidu.com/view/8d2e8723ba23482fb4daa58da0116c175e0e1e3e.html"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 12",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%B5%B7%E5%8D%97%E9%93%9C%E9%BC%93%E5%B2%AD%E6%99%AF%E5%8C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%96%87%E6%98%8C&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "需在高德选点核对车行入口",
    "id": "volcano",
    "point_ids": [
      101
    ],
    "days": [
      13
    ],
    "spot": "雷琼海口火山群世界地质公园",
    "park": "雷琼世界地质公园（海口园区）售票处地上停车场",
    "city": "海口",
    "addr": "海口市秀英区石山镇风景路89号，园区售票处外",
    "tip": "在高德核对停车场车行入口；景区内石阶较多，停车后先评估老人体力，雨天改去海南省博物馆。",
    "sources": [
      {
        "label": "园区周边停车位置资料",
        "url": "https://www.modiauto.com.cn/parking/h63571.html"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 13",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E9%9B%B7%E7%90%BC%E4%B8%96%E7%95%8C%E5%9C%B0%E8%B4%A8%E5%85%AC%E5%9B%AD%EF%BC%88%E6%B5%B7%E5%8F%A3%E5%9B%AD%E5%8C%BA%EF%BC%89%E5%94%AE%E7%A5%A8%E5%A4%84%E5%9C%B0%E4%B8%8A%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%B5%B7%E5%8F%A3&callnative=1"
  },
  {
    "fee": "现行收费待确认，以现场公示为准",
    "status": "需在高德选点核对车行入口",
    "id": "qilou",
    "point_ids": [
      102,
      103,
      120
    ],
    "days": [
      13
    ],
    "spot": "海口骑楼老街 / 海口钟楼 / 水巷口",
    "park": "友谊商业广场停车场",
    "city": "海口",
    "addr": "海口市龙华区大同路2号友谊商业广场",
    "tip": "先在高德选车库入口，逛骑楼老街后向北步行约3分钟即达海口钟楼；若住附近酒店，留车酒店更轻松。不要开进中山路。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B038202X1S"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 13",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E5%8F%8B%E8%B0%8A%E5%95%86%E4%B8%9A%E5%B9%BF%E5%9C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%B5%B7%E5%8F%A3&callnative=1"
  },
  {
    "fee": "官网明确：免费室外停车场",
    "status": "官网免费停车信息（仍以到场公示为准）",
    "id": "hainan-museum",
    "point_ids": [
      104
    ],
    "days": [
      13
    ],
    "spot": "海南省博物馆（雨天/文化线）",
    "park": "海南省博物馆室外停车场",
    "city": "海口",
    "addr": "海口市琼山区国兴大道76号，海南省博物馆院内室外停车区",
    "tip": "官网现列76号，旧攻略常写68号；按博物馆停车入口选点，不把地下停车或省图书馆停车混为一谈。",
    "sources": [
      {
        "label": "海南省博物馆官网交通服务",
        "url": "https://www.hainanmuseum.org/hnbwgcms/node/627"
      }
    ],
    "checked": "2026-12-09",
    "day": "Day 13",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%B5%B7%E5%8D%97%E7%9C%81%E5%8D%9A%E7%89%A9%E9%A6%86%E5%AE%A4%E5%A4%96%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%B5%B7%E5%8F%A3&callnative=1"
  },
  {
    "id": "wugong-temple",
    "point_ids": [
      119
    ],
    "days": [
      13
    ],
    "day": "Day 13",
    "spot": "海口五公祠（文化线备选）",
    "park": "海口五公祠地下停车场",
    "city": "海口",
    "addr": "海口市琼山区红城湖路86号",
    "lat": 20.006694,
    "lng": 110.359761,
    "fee": "现行收费待确认，以现场公示为准",
    "status": "停车场地图点位可查",
    "tip": "距海南省博物馆仅约5分钟车程，停好地下车库步行入园；适合不想爬火山口或小雨时与省博连逛。",
    "sources": [
      {
        "label": "高德地点资料",
        "url": "https://www.amap.com/place/B0JA6AE4HP"
      }
    ],
    "checked": "2026-12-12",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=110.359761%2C20.006694%2C%E6%B5%B7%E5%8F%A3%E4%BA%94%E5%85%AC%E7%A5%A0%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"
  }
];
const PACKING_CHECKLIST = [{"cat": "证件与金融", "items": ["4 人身份证原件（务必随身带！65岁以上免门票、坐船、博物馆、免税全要刷）", "驾驶证原件 + 信用卡（租车押金）", "老人医保卡 + 既往病历摘要/近期体检或处方单拍照存手机", "短期境内旅游意外险保单（含老人及突发急性病医疗）"]}, {"cat": "衣物与防滑（应对南北温差）", "items": ["三亚段：短袖、透气薄长袖、防晒冰袖/遮阳帽、墨镜", "万宁/琼海/文昌/海口段：抓绒/针织开衫 + 轻薄防风外套或薄羽绒（降温阴雨仅14-18℃）", "防滑平底运动鞋（每人必带，不穿酒店一次性拖鞋进浴室或走海边）", "晴雨折叠伞 2～3 把 + 一次性轻便雨衣（海边风大打伞不便时用）"]}, {"cat": "老人健康与随车神器", "items": ["常用处方药（降压/降糖/心脏药等，多备3-5天量，分开放置不放同一箱）", "便携电子血压计、晕船贴/晕车药、创可贴、肠胃药、防蚊液", "轻便折叠小凳 1～2 把（排队、海边看日落随时坐）", "便携保温杯（老人习惯喝热水，景区和路上极实用）"]}, {"cat": "自驾车内必备", "items": ["手机车载支架 + 多口车载充电器 + 长充电线", "落地后在超市买：整箱矿泉水(24瓶)、常温牛奶、低糖面包、抽纸/湿巾、垃圾袋", "取车绕车拍视频检查：玻璃、轮毂、划痕、备胎；问清海口站还车网点的具体位置和营业时间"]}];
const HOSPITALS = [{"seg": "Day 1～4 · 三亚市区", "name": "三亚市人民医院（华西三亚医院）", "level": "三甲", "addr": "三亚市天涯区解放路 558 号", "tel": "0898-88557733", "note": "24小时急诊，心脑血管急症救治完善", "amap_nav": "https://uri.amap.com/search?keyword=%E4%B8%89%E4%BA%9A%E5%B8%82%E4%BA%BA%E6%B0%91%E5%8C%BB%E9%99%A2&city=%E4%B8%89%E4%BA%9A&callnative=1", "lat": 18.2528, "lng": 109.5119}, {"seg": "Day 4～5 · 海棠湾", "name": "解放军总医院海南医院（301 医院）", "level": "三甲", "addr": "三亚市海棠湾江林路 80 号", "tel": "0898-96301", "note": "24小时热线 0898-96301 / 总机 0898-38866666", "amap_nav": "https://uri.amap.com/search?keyword=%E8%A7%A3%E6%94%BE%E5%86%9B%E6%80%BB%E5%8C%BB%E9%99%A2%E6%B5%B7%E5%8D%97%E5%8C%BB%E9%99%A2&city=%E4%B8%89%E4%BA%9A&callnative=1", "lat": 18.3562, "lng": 109.7368}, {"seg": "Day 6～7 · 陵水", "name": "陵水黎族自治县人民医院", "level": "二甲综合", "addr": "陵水县椰林镇陵文路 232 号", "tel": "0898-83300004", "note": "青岛大学附属医院海南分院，24小时急诊", "amap_nav": "https://uri.amap.com/search?keyword=%E9%99%B5%E6%B0%B4%E9%BB%8E%E6%97%8F%E8%87%AA%E6%B2%BB%E5%8E%BF%E4%BA%BA%E6%B0%91%E5%8C%BB%E9%99%A2&city=%E9%99%B5%E6%B0%B4&callnative=1", "lat": 18.506, "lng": 110.0372}, {"seg": "Day 8～9 · 万宁", "name": "万宁市人民医院", "level": "三级综合", "addr": "万宁市环市三东路 1 号", "tel": "0898-62268633", "note": "胸痛中心 / 卒中中心 / 创伤中心，24小时急诊", "amap_nav": "https://uri.amap.com/search?keyword=%E4%B8%87%E5%AE%81%E5%B8%82%E4%BA%BA%E6%B0%91%E5%8C%BB%E9%99%A2&city=%E4%B8%87%E5%AE%81&callnative=1", "lat": 18.7965, "lng": 110.391}, {"seg": "Day 10～11 · 琼海", "name": "琼海市人民医院", "level": "三甲", "addr": "琼海市嘉积镇富海路 33 号", "tel": "0898-62931453", "note": "海南东部区域医疗中心，24小时急诊", "amap_nav": "https://uri.amap.com/search?keyword=%E7%90%BC%E6%B5%B7%E5%B8%82%E4%BA%BA%E6%B0%91%E5%8C%BB%E9%99%A2&city=%E7%90%BC%E6%B5%B7&callnative=1", "lat": 19.246, "lng": 110.4668}, {"seg": "Day 11～12 · 文昌", "name": "文昌市人民医院（同济文昌医院）", "level": "三甲", "addr": "文昌市文城镇文清大道 42 号", "tel": "0898-63222279", "note": "急诊科专线 0898-63222279 / 总机 0898-63222195", "amap_nav": "https://uri.amap.com/search?keyword=%E6%96%87%E6%98%8C%E5%B8%82%E4%BA%BA%E6%B0%91%E5%8C%BB%E9%99%A2&city=%E6%96%87%E6%98%8C&callnative=1", "lat": 19.6122, "lng": 110.7535}, {"seg": "Day 12～14 · 海口", "name": "海南省人民医院（秀英院区）", "level": "三甲", "addr": "海口市秀英区秀华路 19 号", "tel": "0898-963399", "note": "全省综合实力最强三甲，高级卒中/胸痛中心", "amap_nav": "https://uri.amap.com/search?keyword=%E6%B5%B7%E5%8D%97%E7%9C%81%E4%BA%BA%E6%B0%91%E5%8C%BB%E9%99%A2&city=%E6%B5%B7%E5%8F%A3&callnative=1", "lat": 20.0068, "lng": 110.2896}];

const SCENIC_MAPS = {
  '大小洞天旅游区': {
    id: 'daxiaodongtian', day: 1, image: 'assets/images/scenic-maps/daxiaodongtian.jpg',
    url: 'https://www.sanyapark.com/about/show.php?id=131',
    note: '来源：大小洞天景区官网。具体道路和设施请以现场为准。'
  },
  '南山文化旅游区': {
    id: 'nanshan', day: 2, image: 'assets/images/scenic-maps/nanshan.jpg',
    url: 'https://tour.369.me/hs/ns/',
    note: '来源：第三方导览图网站，非已核实的现行官方图；路线和设施请以现场为准。'
  },
  '雷琼海口火山群世界地质公园': {
    id: 'volcano', day: 13, image: 'assets/images/scenic-maps/volcano.jpg',
    url: 'http://geopark-leiqiong.com/menu/detail?id=464',
    note: '来源：景区官网马鞍岭导游图，图片路径显示为2020年；路线和设施请以现场为准。'
  },
  '海南省博物馆（雨天备选）': {
    id: 'hainan-museum', day: 13, image: 'assets/images/scenic-maps/hainan-museum.jpg',
    url: 'https://www.hainanmuseum.org/hnbwgcms/info/2852',
    note: '来源：海南省博物馆官网，2019年中文手绘图；展厅和服务信息以馆方最新公告为准。此馆不是中国（海南）南海博物馆。'
  },
  '兴隆热带植物园': {
    url: 'https://huodong.ctrip.com/ottd-activity/dest/t14993748.html',
    label: '查看携程手机导游介绍',
    note: '携程页面介绍了包含园内地图的手机导游，但未能直接查看地图；页面提示通过微信小程序购买，能否使用及费用请以实际页面为准。'
  }
};
