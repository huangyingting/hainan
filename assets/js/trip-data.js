const DAY_META = {"1":{"date":"1月2日 周六","drive":"机场→崖州约45分(40km)","title":"抵达—崖州古城—大小洞天日落","sun":"约18:10 大小洞天/崖州湾海边日落（午饭顺路逛崖州古城）","rain":"雨天备选：招商花园里室内逛吃 + 酒店休整","meals":"午：崖城港门粉 ｜ 晚：招商花园里简餐（落地先买整箱水+水果放车上）"},"2":{"date":"1月3日 周日","drive":"崖州→三亚湾约40分(35km)","title":"南山文化旅游区—椰梦长廊日落","sun":"约18:10 椰梦长廊最经典海边日落","rain":"雨天备选：南山圆通宝殿(室内)+素斋，雨大提前赴三亚湾","meals":"午：南山缘起楼素斋 ｜ 晚：三亚湾/第一市场小吃（园区大，备小点心+热水）"},"3":{"date":"1月4日 周一","drive":"单程约20分钟（住三亚湾不换酒店）","title":"西岛主线慢游—天涯镇日落（停航备选：天涯海角）","sun":"约18:10 天涯镇海边咖啡馆或椰梦长廊日落","rain":"遇风浪停航改逛天涯海角或室内三亚海旅免税城","meals":"午：西岛简餐+自带干粮 ｜ 晚：三亚湾家常菜（上岛必带面包/鸡蛋/水果/水）"},"4":{"date":"1月5日 周二","drive":"三亚湾→鹿回头→亚龙湾约40分","title":"大东海—半山半岛帆船港—鹿回头","sun":"14:30帆船港顺路慢逛，16:30上鹿回头看日落+夜景","rain":"雨天备选：大东海1号港湾城(室内)，雾大取消鹿回头","meals":"午：大东海家常菜 ｜ 晚：博后村椰子鸡/糟粕醋（上鹿回头前备点零食和水）"},"5":{"date":"1月6日 周三","drive":"亚龙湾→海棠湾约35分(25km)","title":"亚龙湾(玫瑰谷可选)—海棠湾","sun":"东海岸看晨光，博后村旁可顺路逛玫瑰谷+亚龙湾海滩","rain":"雨天备选：三亚国际免税城(超大室内商场，极适合老人)","meals":"午：亚龙湾百花谷/博后村 ｜ 晚：海棠湾林旺夜市（海边餐少，车上常备水果水）"},"6":{"date":"1月7日 周四","drive":"海棠湾→清水湾约50分(35km)","title":"海棠湾休整—陵水清水湾","sun":"傍晚清水湾晚霞，次日清晨看日出","rain":"雨天备选：清水湾雅都荟室内商业街喝茶吃饭","meals":"午：免税城美食城/林旺 ｜ 晚：陵水英州镇家常菜（在英州补一次水果和水）"},"7":{"date":"1月8日 周五","drive":"清水湾至疍家博物馆约8～14公里，留15～30分钟；新村至香水湾约30公里，留35～50分钟","title":"清水湾—新村港—香水湾入住","sun":"新村午饭后直接入住香水湾，傍晚就近看海","rain":"保留室内博物馆，取消渔港和海边步行；午饭后照常前往香水湾酒店休息。","meals":"午：新村镇陵水酸粉或码头家常菜 ｜ 晚：香水湾酒店附近的家常菜。"},"8":{"date":"1月9日 周六","drive":"香水湾度假区经日月湾海门至石梅湾九里约28公里，留35～50分钟，不含停留","title":"香水湾退房—日月湾可选—石梅湾","sun":"香水湾看晨光，退房后向北去石梅湾","rain":"风大或下雨直接去石梅湾，选择凤凰九里书屋或酒店休息，不赶海边。","meals":"午：石梅湾九里简餐（若上岛则岛上简餐） ｜ 晚：九里商业街家常菜或后安粉。"},"9":{"date":"1月10日 周日","drive":"九里至兴隆镇中心约15公里，至植物园约17公里；单程留20～35分钟","title":"石梅湾—兴隆半日游—回石梅湾","sun":"植物园 / 巴厘村择一，镇上喝茶后回原酒店","rain":"兴隆可改喝老爸茶；不想出车就在凤凰九里书屋看海。","meals":"午：兴隆南洋风味老店 / 归侨老爸茶 ｜ 晚：石梅湾九里商业街。"},"10":{"date":"1月11日 周一","drive":"无固定车程，可全天不开车","title":"万宁石梅湾机动日 · 不换酒店、深度休整","sun":"住原酒店第3晚，海滩/书屋发呆优先","rain":"雨大或风大就在酒店或凤凰九里书屋室内看海，全天不出车。","meals":"午：石梅湾九里简餐 ｜ 晚：九里商业街家常菜或后安粉。"},"11":{"date":"1月12日 周二","drive":"石梅湾→博鳌约1小时15分(85km)","title":"石梅湾—留客村蔡家宅—琼海博鳌","sun":"北上顺路逛侨乡第一宅蔡家宅，下午博鳌镇慢逛","rain":"雨天备选：博鳌镇老爸茶店/海的故事室内看海听雨","meals":"午：博鳌镇海滨路家常菜 ｜ 晚：博鳌老街琼海杂粮小吃/清补凉"},"12":{"date":"1月13日 周三","drive":"博鳌→潭门15分→文昌1小时10分","title":"南海博物馆(周三)—潭门—文昌","sun":"核心为室内恒温博物馆，全天候友好","rain":"极佳雨天行程：南海博物馆全程室内有电梯","meals":"午：潭门渔港海鲜粥/清蒸鱼 ｜ 晚：文昌市区家常菜（博物馆内禁饮食，水杯放包里）"},"13":{"date":"1月14日 周四","drive":"文昌→海口约1小时15分(75km)","title":"文昌孔庙 & 文南老街—海口日落","sun":"停一次车步行连逛孔庙+文南老街；18:05云洞/世纪公园日落","rain":"雨天备选：文南老街骑楼廊檐挡雨，海口酒店周边用餐","meals":"午：文南老街老爸茶+白切文昌鸡 ｜ 晚：海口市区家常菜（看日落前先垫点水果面包）"},"14":{"date":"1月15日 周五","drive":"市区→火山口单程约35分","title":"火山口(或省博+五公祠)—骑楼 & 钟楼","sun":"上午火山口或省博+五公祠文化线，下午骑楼+钟楼步行串联","rain":"雨天备选：取消火山口，改去海南省博物馆(室内免费电梯)","meals":"午：火山口外围农家菜或回市区 ｜ 晚：骑楼/水巷口辣汤饭（去火山口带水和小零食）"},"15":{"date":"1月16日 周六","drive":"海口站还车；白云机场至白云站附近预留40～70分钟","title":"海口乘火车—HO1869抵穗—白云站晚间会合","sun":"1月16日HO1869预计17:30抵T3，火车预计21:30抵广州白云站","rain":"留意航班和火车正晚点；按酒店及车站现场指引接站。","meals":"午：火车组提前准备 ｜ 晚：机场组先在酒店附近用餐，火车组提前用餐"},"16":{"date":"1月17日 周日","drive":"白云站→番禺万博约45分→陈村花市25分→顺德大良20分","title":"番禺万博午饭会友—陈村花海—住顺德大良吃顺德菜","sun":"腊月初十顺路看陈村年桔蝴蝶兰，晚间大良慢吃顺德菜","rain":"番禺聚餐与顺德老字号均在室内；遇雨跳过陈村花海直抵大良入住。","meals":"早：白云站附近 ｜ 午：番禺万博四海城会友 ｜ 晚：顺德大良毋米粥/桑拿鸡鱼/双皮奶"},"17":{"date":"1月18日 周一","drive":"顺德大良→新会小鸟天堂约1小时→开平自力村55分→赤坎10分","title":"新会小鸟天堂 & 陈皮烧鹅—开平自力村世遗—赤坎古镇夜景","sun":"上午坐船零步行看百鸟，午后自力村世遗碉楼，晚看赤坎打铁花","rain":"遇雨保留陈皮村美食与赤坎百年骑楼廊檐/铛铛车，视雨势精简自力村田野。","meals":"早：顺德大良早茶/双皮奶 ｜ 午：新会陈皮村·古井烧鹅 ｜ 晚：赤坎侨乡黄鳝饭"},"18":{"date":"1月19日 周二","drive":"赤坎→珠海太空中心约1.5小时→斗门御温泉35～40分","title":"珠海太空中心新馆（周二开馆）—珠海斗门御温泉泡汤 & 大餐庙会","sun":"上午1:1天宫空间站全室内打卡，下午泡天然真温泉，晚逛古风大餐庙会","rain":"太空中心全室内恒温+温泉休闲，雨天体验依然极佳。","meals":"早：赤坎晨景早茶 ｜ 午：金湾/太空中心附近简餐 ｜ 晚：御温泉古风大餐庙会"},"19":{"date":"1月20日 周三","drive":"斗门御温泉→港珠澳大桥口岸约50～60分→珠海市区15分","title":"港珠澳大桥游（登蓝海豚岛）—珠海市区连住2晚—情侣路日月贝","sun":"上午刷身份证登世界最长跨海大桥，傍晚香炉湾海风日落与日月贝夜景","rain":"大桥大巴小雨常照开；若下午雨大跳过景山与海边，先入住珠海市区酒店休整。","meals":"早：御温泉酒店早餐 ｜ 午：拱北/吉大粤菜茶餐厅 ｜ 晚：珠海香洲/湾仔清蒸海鲜"},"20":{"date":"1月21日 周四","drive":"方案A：拱北过关+全程免费发财车 ｜ 方案B：港珠澳大桥珠海口岸发团","title":"澳门 1 日游（发财车 0 车费环线 / 大桥口岸报团备选）","sun":"16:00 永利皇宫免费缆车；18:15 回威尼斯人/伦敦人/银河坐免费车返关闸","rain":"威尼斯人/伦敦人/巴黎人全室内二楼连廊，下雨几乎零影响","meals":"午：半岛葡国菜或茶餐厅 ｜ 下午茶：官也街猪扒包/木糠布丁 ｜ 晚：回珠海吃热汤家常菜"},"21":{"date":"1月22日 周五","drive":"珠海北上广州约1.5～2小时（沿线四选一顺路主题）","title":"珠海北上（中山故居/宝墨园/长隆/科学中心任选）—花城广场 & 珠江夜游","sun":"19:30 全员合体乘珠江夜游游船 360° 赏广州塔小蛮腰夜景","rain":"雨天优先选全室内的广东科学中心或南越王博物院，夜游遇大雨改室内观江景。","meals":"午：按所选线路（中山石岐乳鸽 / 沙湾姜埋奶 / 景区简餐） ｜ 晚：珠江新城正宗粤菜"},"22":{"date":"1月23日 周六","drive":"7座车停酒店不开，老城区打两辆网约车","title":"西关早茶—陈家祠—白鹅潭广东非遗馆—芳村腊月花市","sun":"百年西关与三江交汇新地标江景 + 腊月芳村年桔蝴蝶兰花海","rain":"早茶、陈家祠廊檐与白鹅潭超大室内展馆极度雨天友好，遇雨可跳过户外花市。","meals":"早：西关点都德/陶陶居/泮溪早茶 ｜ 晚：荔湾老字号或回珠江新城用餐"},"23":{"date":"1月24日 周日","drive":"珠江新城↔佛山祖庙单程35分；下午停酒店打车逛一德路","title":"佛山祖庙高桩醒狮 & 岭南天地—广州一德路腊月年货手信街","sun":"上午看高桩醒狮年味拉满，下午逛一德路海味干货办齐广式年货手信","rain":"遇雨祖庙醒狮暂停，改逛岭南天地骑楼与一德路沿街商铺/市内商圈买手信。","meals":"午：佛山岭南天地粤菜/双皮奶 ｜ 晚：珠江新城收官粤菜大餐"},"24":{"date":"1月25日 周一","drive":"珠江新城→白云机场约35～45分钟（春运工作日留足余量）","title":"广州白云机场同店还车—6人同飞上海","sun":"按租车订单核对还车网点、费用和接驳，预留充足时间办理乘机手续","rain":"雨天提早20分钟出发，手信前一晚打包完毕；若非粤A牌注意工作日高峰限行。","meals":"早：酒店早餐 ｜ 午：按航班时间机场或提前用餐"}};
const POINTS = [{"day":1,"type":"机场","name":"三亚凤凰国际机场","addr":"三亚市天涯区凤凰路","lat":18.303648,"lng":109.41682,"note":"1月2日上午抵达；取车请使用单独的神州租车服务点地址，机场航站楼不是取车车位。","id":1,"amap_nav_url":"https://uri.amap.com/navigation?to=109.41682%2C18.303648%2C%E4%B8%89%E4%BA%9A%E5%87%A4%E5%87%B0%E5%9B%BD%E9%99%85%E6%9C%BA%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"},{"id":106,"day":1,"type":"取车点","name":"神州租车（三亚凤凰机场T1/T3服务点）","addr":"三亚市天涯区凤凰机场贵宾楼对面","lat":18.307937,"lng":109.42662,"note":"1月2日上午取车。神州官网T1、T3服务点当前列出同一地址和坐标，均标注24H；按订单核对所订服务点、到达航站楼及步行或接驳指引，不直接套用旧攻略的海航快捷酒店地址。","tel":"17898991645","source_url":"https://service.zuche.com/city/search.do?enName=sanya","source_label":"神州官网网点查询（2026-12-09）","amap_nav_url":"https://uri.amap.com/navigation?to=109.42662%2C18.307937%2C%E7%A5%9E%E5%B7%9E%E7%A7%9F%E8%BD%A6%EF%BC%88%E4%B8%89%E4%BA%9A%E5%87%A4%E5%87%B0%E6%9C%BA%E5%9C%BAT1%2FT3%E6%9C%8D%E5%8A%A1%E7%82%B9%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":107,"day":1,"type":"景点","name":"崖州古城（文明门/崖城学宫）","addr":"三亚市崖州区崖城村崖保路(G225)","lat":18.370693,"lng":109.166017,"note":"距吃港门粉的崖城老街仅约1公里顺路零绕路；中国最南端古城与孔庙（崖城学宫，国保单位），免费免预约（周一常闭馆，Day 1周六开放），平缓逛30-45分钟","amap_nav_url":"https://uri.amap.com/navigation?to=109.166017%2C18.370693%2C%E5%B4%96%E5%B7%9E%E5%8F%A4%E5%9F%8E%EF%BC%88%E6%96%87%E6%98%8E%E9%97%A8/%E5%B4%96%E5%9F%8E%E5%AD%A6%E5%AE%AB%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":1,"type":"景点","name":"大小洞天旅游区（傍晚看日落）","addr":"三亚市崖州区崖城","lat":18.305968,"lng":109.155969,"note":"15:00入园乘观光车避开烈日，18:10左右可在海边或崖州湾看日落","id":2,"amap_nav_url":"https://uri.amap.com/navigation?to=109.155969%2C18.305968%2C%E5%A4%A7%E5%B0%8F%E6%B4%9E%E5%A4%A9%E6%97%85%E6%B8%B8%E5%8C%BA%EF%BC%88%E5%82%8D%E6%99%9A%E7%9C%8B%E6%97%A5%E8%90%BD%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":1,"type":"美食小吃","name":"崖城老街小吃（港门粉/虾饼/清补凉）","addr":"三亚市崖州区崖城水南大道/老街一带","lat":18.376642,"lng":109.157625,"note":"午饭或晚饭推荐：崖州港门粉（海鲜清汤米粉，鲜甜不辣，很适合老人）、虾饼、清补凉","id":3,"amap_nav_url":"https://uri.amap.com/navigation?to=109.157625%2C18.376642%2C%E5%B4%96%E5%9F%8E%E8%80%81%E8%A1%97%E5%B0%8F%E5%90%83%EF%BC%88%E6%B8%AF%E9%97%A8%E7%B2%89%2F%E8%99%BE%E9%A5%BC%2F%E6%B8%85%E8%A1%A5%E5%87%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":1,"type":"超市补给","name":"【主力补给1】崖州招商花园里商超","addr":"三亚市崖州区创意路招商花园里","lat":18.3348,"lng":109.1652,"note":"地下车库极大好停车！建议落地第一站买整箱矿泉水(24瓶)、常温纯牛奶、面包、水果和纸巾放后备箱","id":4,"amap_nav_url":"https://uri.amap.com/navigation?to=109.1652%2C18.3348%2C%E3%80%90%E4%B8%BB%E5%8A%9B%E8%A1%A5%E7%BB%991%E3%80%91%E5%B4%96%E5%B7%9E%E6%8B%9B%E5%95%86%E8%8A%B1%E5%9B%AD%E9%87%8C%E5%95%86%E8%B6%85&mode=car&coordinate=gaode&callnative=1"},{"day":1,"type":"雨天室内","name":"崖州招商花园里（雨天室内备选）","addr":"三亚市崖州区创意路与科技城片区","lat":18.3345,"lng":109.1647,"note":"下雨天不进大小洞天时的室内备选：吃午晚饭、逛超市、带老人避雨歇脚","id":5,"amap_nav_url":"https://uri.amap.com/navigation?to=109.1647%2C18.3345%2C%E5%B4%96%E5%B7%9E%E6%8B%9B%E5%95%86%E8%8A%B1%E5%9B%AD%E9%87%8C%EF%BC%88%E9%9B%A8%E5%A4%A9%E5%AE%A4%E5%86%85%E5%A4%87%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":1,"type":"200-300档酒店","name":"三亚圣森设计民宿(南山寺崖州湾科技城店)","addr":"三亚市崖州区青椰广场7栋26楼","lat":18.352281,"lng":109.172625,"price":"¥190/晚起","rating":"4.9分(161条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=115832136&checkIn=2027-01-02&checkOut=2027-01-03","note":"【1/2-1/3 住1晚 · 停车政策待与酒店确认】高层电梯，配厨房/洗衣机/冰箱，支持免费取消，距大小洞天与南山均约10-15分钟","id":6,"amap_nav_url":"https://uri.amap.com/navigation?to=109.172625%2C18.352281%2C%E4%B8%89%E4%BA%9A%E5%9C%A3%E6%A3%AE%E8%AE%BE%E8%AE%A1%E6%B0%91%E5%AE%BF%28%E5%8D%97%E5%B1%B1%E5%AF%BA%E5%B4%96%E5%B7%9E%E6%B9%BE%E7%A7%91%E6%8A%80%E5%9F%8E%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":1,"type":"200-300档酒店","name":"印御廷·三川苑(三亚南山北站店)","addr":"三亚市崖州区郎坟村郎坟小组21号","lat":18.310313,"lng":109.219412,"price":"¥201/晚起","rating":"4.9分(121条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=133241254&checkIn=2027-01-02&checkOut=2027-01-03","note":"【1/2-1/3 住1晚 · 停车政策待与酒店确认】离南山景区仅约5分钟车程，口碑好；订前建议确认一楼房型或电梯","id":7,"amap_nav_url":"https://uri.amap.com/navigation?to=109.219412%2C18.310313%2C%E5%8D%B0%E5%BE%A1%E5%BB%B7%C2%B7%E4%B8%89%E5%B7%9D%E8%8B%91%28%E4%B8%89%E4%BA%9A%E5%8D%97%E5%B1%B1%E5%8C%97%E7%AB%99%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":1,"type":"200-300档酒店","name":"三亚云崖海阁设计艺术酒店(南山寺崖州湾海滩店)","addr":"三亚市崖州区新道街海湾一号璞海小区4号楼1306","lat":18.332618,"lng":109.152025,"price":"¥298/晚起","rating":"4.7分(257条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=127600071&checkIn=2027-01-02&checkOut=2027-01-03","note":"【1/2-1/3 住1晚 · 停车政策待与酒店确认】高层电梯1房1厅海景套房，近崖州湾海滩与大小洞天","id":8,"amap_nav_url":"https://uri.amap.com/navigation?to=109.152025%2C18.332618%2C%E4%B8%89%E4%BA%9A%E4%BA%91%E5%B4%96%E6%B5%B7%E9%98%81%E8%AE%BE%E8%AE%A1%E8%89%BA%E6%9C%AF%E9%85%92%E5%BA%97%28%E5%8D%97%E5%B1%B1%E5%AF%BA%E5%B4%96%E5%B7%9E%E6%B9%BE%E6%B5%B7%E6%BB%A9%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":1,"type":"300-500档酒店","name":"三亚佳圣海景酒店(崖州湾科技城南山寺店)","addr":"三亚市崖州区三亚璞海小区4号楼12A06","lat":18.332111,"lng":109.151705,"price":"¥311/晚起","rating":"4.9分(260条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=120175891&checkIn=2027-01-02&checkOut=2027-01-03","note":"【1/2-1/3 住1晚 · 停车政策待与酒店确认】4.9超高分，高层电梯一房一厅海景房，空间宽敞适合老人","id":9,"amap_nav_url":"https://uri.amap.com/navigation?to=109.151705%2C18.332111%2C%E4%B8%89%E4%BA%9A%E4%BD%B3%E5%9C%A3%E6%B5%B7%E6%99%AF%E9%85%92%E5%BA%97%28%E5%B4%96%E5%B7%9E%E6%B9%BE%E7%A7%91%E6%8A%80%E5%9F%8E%E5%8D%97%E5%B1%B1%E5%AF%BA%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":1,"type":"300-500档酒店","name":"南山寺沐隐·清欢渡雨林景观民宿","addr":"三亚市崖州区南山村南山二组86号","lat":18.316265,"lng":109.183921,"price":"¥359/晚起","rating":"4.8分(494条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=129681049&checkIn=2027-01-02&checkOut=2027-01-03","note":"【1/2-1/3 住1晚 · 停车政策待与酒店确认 · 含早】494条点评4.8分，安静雨林庭院，免费取消","id":10,"amap_nav_url":"https://uri.amap.com/navigation?to=109.183921%2C18.316265%2C%E5%8D%97%E5%B1%B1%E5%AF%BA%E6%B2%90%E9%9A%90%C2%B7%E6%B8%85%E6%AC%A2%E6%B8%A1%E9%9B%A8%E6%9E%97%E6%99%AF%E8%A7%82%E6%B0%91%E5%AE%BF&mode=car&coordinate=gaode&callnative=1"},{"day":1,"type":"300-500档酒店","name":"三亚招商馨乐庭崖州湾公寓酒店","addr":"三亚市崖州区创意路9号","lat":18.334613,"lng":109.164684,"price":"¥418/晚起","rating":"4.8分(1,388条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=120745448&checkIn=2027-01-02&checkOut=2027-01-03","note":"【1/2-1/3 住1晚 · 停车政策待与酒店确认】品牌服务式公寓，1,388条点评4.8分，配双床房/电梯/洗烘一体机，带老人极省心","id":11,"amap_nav_url":"https://uri.amap.com/navigation?to=109.164684%2C18.334613%2C%E4%B8%89%E4%BA%9A%E6%8B%9B%E5%95%86%E9%A6%A8%E4%B9%90%E5%BA%AD%E5%B4%96%E5%B7%9E%E6%B9%BE%E5%85%AC%E5%AF%93%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"},{"day":1,"type":"300-500档酒店","name":"三亚栖楠山·疗愈山居(南山寺崖州湾科技城店)","addr":"三亚市崖州区南山村二小组槟椰林农庄南约70米","lat":18.318901,"lng":109.18274,"price":"¥457/晚起","rating":"4.9分(959条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=124700655&checkIn=2027-01-02&checkOut=2027-01-03","note":"【1/2-1/3 住1晚 · 停车政策待与酒店确认 · 含早】全国甲级民宿·海南省金宿，959条点评4.9分","id":12,"amap_nav_url":"https://uri.amap.com/navigation?to=109.18274%2C18.318901%2C%E4%B8%89%E4%BA%9A%E6%A0%96%E6%A5%A0%E5%B1%B1%C2%B7%E7%96%97%E6%84%88%E5%B1%B1%E5%B1%85%28%E5%8D%97%E5%B1%B1%E5%AF%BA%E5%B4%96%E5%B7%9E%E6%B9%BE%E7%A7%91%E6%8A%80%E5%9F%8E%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":2,"type":"景点","name":"南山文化旅游区","addr":"三亚市崖州区南山村","lat":18.298438,"lng":109.210668,"note":"8:30入园，务必买观光车票；65岁以上免首道门票；15:30出园直接开赴三亚湾看日落","id":13,"amap_nav_url":"https://uri.amap.com/navigation?to=109.210668%2C18.298438%2C%E5%8D%97%E5%B1%B1%E6%96%87%E5%8C%96%E6%97%85%E6%B8%B8%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"},{"day":2,"type":"景点","name":"椰梦长廊（经典海边日落）","addr":"三亚市天涯区三亚湾路","lat":18.26767,"lng":109.485379,"note":"17:40-18:20看海南最经典日落，步道平缓有长椅，老人散步极舒服","id":14,"amap_nav_url":"https://uri.amap.com/navigation?to=109.485379%2C18.26767%2C%E6%A4%B0%E6%A2%A6%E9%95%BF%E5%BB%8A%EF%BC%88+%E7%BB%8F%E5%85%B8%E6%B5%B7%E8%BE%B9%E6%97%A5%E8%90%BD%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":2,"type":"美食小吃","name":"南山缘起楼素斋","addr":"南山文化旅游区内","lat":18.2975,"lng":109.2098,"note":"午饭直接在景区内吃素斋自助或素面，清淡易消化、免去往返奔波，下雨天也可在此避雨","id":15,"amap_nav_url":"https://uri.amap.com/navigation?to=109.2098%2C18.2975%2C%E5%8D%97%E5%B1%B1%E7%BC%98%E8%B5%B7%E6%A5%BC%E7%B4%A0%E6%96%8B&mode=car&coordinate=gaode&callnative=1"},{"day":2,"type":"美食小吃","name":"三亚第一市场/群众街小吃片区","addr":"三亚市天涯区新建街与群众街一带","lat":18.2485,"lng":109.507,"note":"晚餐或小吃推荐：抱罗粉、椰奶清补凉、海南粉、水果炒冰、椰子鸡火锅（清淡不油腻）","id":16,"amap_nav_url":"https://uri.amap.com/navigation?to=109.507%2C18.2485%2C%E4%B8%89%E4%BA%9A%E7%AC%AC%E4%B8%80%E5%B8%82%E5%9C%BA%2F%E7%BE%A4%E4%BC%97%E8%A1%97%E5%B0%8F%E5%90%83%E7%89%87%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"},{"day":2,"type":"超市补给","name":"三亚旺豪超市（胜利广场店）","addr":"三亚市天涯区胜利路与建港路交叉口","lat":18.2439,"lng":109.5062,"note":"三亚本地口碑极好的大型超市，特产/水果/干粮齐全，适合采购次日上西岛的干粮和饮用水","id":17,"amap_nav_url":"https://uri.amap.com/navigation?to=109.5062%2C18.2439%2C%E4%B8%89%E4%BA%9A%E6%97%BA%E8%B1%AA%E8%B6%85%E5%B8%82%EF%BC%88%E8%83%9C%E5%88%A9%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":2,"type":"200-300档酒店","name":"克拉尔酒店·海岸精选(三亚湾店)","addr":"三亚市天涯区铁路东巷16号","lat":18.25482,"lng":109.500819,"price":"¥155/晚起","rating":"4.8分(339条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=2705938&checkIn=2027-01-03&checkOut=2027-01-05","note":"【1/3-1/5 连住2晚 · 停车政策待与酒店确认】距三亚湾步行440米，评分4.8性价比高，去第一市场和椰梦长廊都近","id":18,"amap_nav_url":"https://uri.amap.com/navigation?to=109.500819%2C18.25482%2C%E5%85%8B%E6%8B%89%E5%B0%94%E9%85%92%E5%BA%97%C2%B7%E6%B5%B7%E5%B2%B8%E7%B2%BE%E9%80%89%28%E4%B8%89%E4%BA%9A%E6%B9%BE%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":2,"type":"200-300档酒店","name":"三亚Blue Holiday海景公寓(三亚湾椰梦长廊店)","addr":"三亚市天涯区三亚湾路155号美丽新海岸小区9-3-509","lat":18.28713,"lng":109.459275,"price":"¥221/晚起","rating":"4.8分(72条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=5439207&checkIn=2027-01-03&checkOut=2027-01-05","note":"【1/3-1/5 连住2晚 · 停车政策待与酒店确认】成熟电梯小区，距三亚湾步行580米，去肖旗港码头（西岛）很顺路","id":19,"amap_nav_url":"https://uri.amap.com/navigation?to=109.459275%2C18.28713%2C%E4%B8%89%E4%BA%9ABlue+Holiday%E6%B5%B7%E6%99%AF%E5%85%AC%E5%AF%93%28%E4%B8%89%E4%BA%9A%E6%B9%BE%E6%A4%B0%E6%A2%A6%E9%95%BF%E5%BB%8A%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":2,"type":"200-300档酒店","name":"Yunhaan·云汉酒店(三亚凤凰国际机场店)","addr":"三亚市天涯区回辉社区四村四路44号二楼","lat":18.304224,"lng":109.447445,"price":"¥249/晚起","rating":"4.7分(109条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=136060679&checkIn=2027-01-03&checkOut=2027-01-05","note":"【1/3-1/5 连住2晚 · 停车政策待与酒店确认】靠近三亚湾西段，去西岛码头和天涯镇方便","id":20,"amap_nav_url":"https://uri.amap.com/navigation?to=109.447445%2C18.304224%2CYunhaan%C2%B7%E4%BA%91%E6%B1%89%E9%85%92%E5%BA%97%28%E4%B8%89%E4%BA%9A%E5%87%A4%E5%87%B0%E5%9B%BD%E9%99%85%E6%9C%BA%E5%9C%BA%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":2,"type":"300-500档酒店","name":"三亚胜意海景酒店","addr":"三亚市天涯区三亚湾路35号","lat":18.256216,"lng":109.497792,"price":"¥347/晚起","rating":"4.5分(6,394条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=344904&checkIn=2027-01-03&checkOut=2027-01-05","note":"【1/3-1/5 连住2晚 · 停车政策待与酒店确认】6,394条点评老牌海景酒店，步行180米即到三亚湾海滩与海月广场","id":21,"amap_nav_url":"https://uri.amap.com/navigation?to=109.497792%2C18.256216%2C%E4%B8%89%E4%BA%9A%E8%83%9C%E6%84%8F%E6%B5%B7%E6%99%AF%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"},{"day":2,"type":"300-500档酒店","name":"三亚海立方度假酒店","addr":"三亚市天涯区三亚湾路193号","lat":18.289873,"lng":109.431049,"price":"¥368/晚起","rating":"4.6分(6,536条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=690765&checkIn=2027-01-03&checkOut=2027-01-05","note":"【1/3-1/5 连住2晚 · 停车政策待与酒店确认】6,536条点评，步行150米到三亚湾海滩，离西岛码头也很近","id":22,"amap_nav_url":"https://uri.amap.com/navigation?to=109.431049%2C18.289873%2C%E4%B8%89%E4%BA%9A%E6%B5%B7%E7%AB%8B%E6%96%B9%E5%BA%A6%E5%81%87%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"},{"day":2,"type":"300-500档酒店","name":"三亚金凤凰海景酒店","addr":"三亚市天涯区三亚湾路63号","lat":18.260623,"lng":109.494455,"price":"¥478/晚起","rating":"4.6分(9,202条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=443551&checkIn=2027-01-03&checkOut=2027-01-05","note":"【1/3-1/5 连住2晚 · 停车政策待与酒店确认】9,202条点评，三亚湾椰梦长廊一线日落海景，早餐时间长很适合老人","id":23,"amap_nav_url":"https://uri.amap.com/navigation?to=109.494455%2C18.260623%2C%E4%B8%89%E4%BA%9A%E9%87%91%E5%87%A4%E5%87%B0%E6%B5%B7%E6%99%AF%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"},{"day":3,"type":"景点","name":"肖旗港码头（西岛游客中心）","addr":"三亚市天涯区天涯镇马岭社区","lat":18.29168,"lng":109.368977,"note":"Day 3 主线核心：上午从肖旗港乘船上西岛（船程约15-20分钟），务必买岛上观光车，逛渔村、珊瑚墙与牛王岭慢游4～5小时；提前1小时实名购门船票，出发前看天气与航班。","id":24,"amap_nav_url":"https://uri.amap.com/navigation?to=109.368977%2C18.29168%2C%E8%82%96%E6%97%97%E6%B8%AF%E7%A0%81%E5%A4%B4%EF%BC%88%E8%A5%BF%E5%B2%9B%E6%B8%B8%E5%AE%A2%E4%B8%AD%E5%BF%83%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":108,"day":3,"type":"备选","name":"天涯海角游览区（0元票需预约）","addr":"三亚市天涯区天涯镇马岭山脚下","lat":18.294,"lng":109.3502,"note":"三亚标志性5A滨海景区，与肖旗港、天涯镇同在5公里海岸线；若遇风浪西岛停航或长辈不想乘船，改走此处（在“天涯海角游览区”公众号领0元实名票，70岁以上刷身份证直入）。","amap_nav_url":"https://uri.amap.com/navigation?to=109.3502%2C18.294%2C%E5%A4%A9%E6%B6%AF%E6%B5%B7%E8%A7%92%E6%B8%B8%E8%A7%88%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"},{"day":3,"type":"景点","name":"天涯镇（蓝白海边小镇·日落）","addr":"三亚市天涯区马岭社区天涯镇（地图标记为马岭街94号停车场）","lat":18.304167,"lng":109.338537,"note":"蓝白滨海渔村，距肖旗港仅约5分钟车程；西岛下岛后体力充沛可顺路喝茶看日落，若未上西岛则与天涯海角连逛。免费免预约。","id":25,"amap_nav_url":"https://uri.amap.com/search?keyword=%E5%A4%A9%E6%B6%AF%E9%95%87%20%E9%A9%AC%E5%B2%AD%E8%A1%97&city=%E4%B8%89%E4%BA%9A&callnative=1"},{"day":3,"type":"雨天室内","name":"三亚海旅免税城（雨天室内备选）","addr":"三亚市吉阳区迎宾路303号","lat":18.289958,"lng":109.529055,"note":"下雨或大风停航时的室内备选：空调电梯齐全，好停车、有餐饮和休息区","id":26,"amap_nav_url":"https://uri.amap.com/search?keyword=%E4%B8%89%E4%BA%9A%E6%B5%B7%E6%97%85%E5%85%8D%E7%A8%8E%E5%9F%8E&city=%E4%B8%89%E4%BA%9A&callnative=1"},{"day":4,"type":"景点","name":"大东海旅游区","addr":"三亚市吉阳区大东海","lat":18.216916,"lng":109.521678,"note":"上午睡懒觉后到大东海吃午饭或在海边树荫下坐一会儿","id":27,"amap_nav_url":"https://uri.amap.com/navigation?to=109.521678%2C18.216916%2C%E5%A4%A7%E4%B8%9C%E6%B5%B7%E6%97%85%E6%B8%B8%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"},{"id":109,"day":4,"type":"景点","name":"三亚半山半岛帆船港","addr":"三亚市吉阳区鹿回头路16号","lat":18.212406,"lng":109.485532,"note":"距鹿回头景区仅约5分钟车程！免费平地欧式游艇码头与海边栈道，14:30-16:00顺路慢逛歇脚，16:30直接上鹿回头看日落夜景","amap_nav_url":"https://uri.amap.com/navigation?to=109.485532%2C18.212406%2C%E4%B8%89%E4%BA%9A%E5%8D%8A%E5%B1%B1%E5%8D%8A%E5%B2%9B%E5%B8%86%E8%88%B9%E6%B8%AF&mode=car&coordinate=gaode&callnative=1"},{"day":4,"type":"景点","name":"鹿回头风景区（山顶日落+夜景）","addr":"三亚市吉阳区南边海路","lat":18.225499,"lng":109.502527,"note":"16:30乘观光车上山，一次看三亚湾日落和亮灯夜景，不走全程山路；下山后30分钟抵亚龙湾","id":28,"amap_nav_url":"https://uri.amap.com/navigation?to=109.502527%2C18.225499%2C%E9%B9%BF%E5%9B%9E%E5%A4%B4%E9%A3%8E%E6%99%AF%E5%8C%BA%EF%BC%88+%E5%B1%B1%E9%A1%B6%E6%97%A5%E8%90%BD%2B%E5%A4%9C%E6%99%AF%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":4,"type":"美食小吃","name":"博后村夜市与家常菜一条街","addr":"三亚市吉阳区博后村主街","lat":18.234571,"lng":109.606331,"note":"晚餐推荐：椰子鸡、糟粕醋火锅（微酸开胃）、现炒家常菜、海南清补凉，人均40-60元","id":29,"amap_nav_url":"https://uri.amap.com/navigation?to=109.606331%2C18.234571%2C%E5%8D%9A%E5%90%8E%E6%9D%91%E5%A4%9C%E5%B8%82%E4%B8%8E%E5%AE%B6%E5%B8%B8%E8%8F%9C%E4%B8%80%E6%9D%A1%E8%A1%97&mode=car&coordinate=gaode&callnative=1"},{"day":4,"type":"雨天室内","name":"大东海1号港湾城/大菠萝（雨天室内）","addr":"三亚市吉阳区榆亚大道136号","lat":18.222652,"lng":109.529103,"note":"大东海地标室内商场，下雨时吃饭喝茶避雨","id":30,"amap_nav_url":"https://uri.amap.com/search?keyword=1%E5%8F%B7%E6%B8%AF%E6%B9%BE%E5%9F%8E&city=%E4%B8%89%E4%BA%9A&callnative=1"},{"day":4,"type":"200-300档酒店","name":"茶朵度假酒店(三亚亚龙湾店)","addr":"三亚市吉阳区博后村红光2组137号","lat":18.233785,"lng":109.612203,"price":"¥206/晚起","rating":"4.8分(81条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=134405895&checkIn=2027-01-05&checkOut=2027-01-06","note":"【1/5-1/6 住1晚 · 停车政策待与酒店确认】位于博后村，距亚龙湾驾车仅约5-8分钟，评分4.8","id":31,"amap_nav_url":"https://uri.amap.com/navigation?to=109.612203%2C18.233785%2C%E8%8C%B6%E6%9C%B5%E5%BA%A6%E5%81%87%E9%85%92%E5%BA%97%28%E4%B8%89%E4%BA%9A%E4%BA%9A%E9%BE%99%E6%B9%BE%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":4,"type":"200-300档酒店","name":"月隐宿精品民宿(三亚亚龙湾店)","addr":"三亚市吉阳区上新一小组78号","lat":18.280431,"lng":109.592007,"price":"¥128/晚起","rating":"4.7分(166条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=104454182&checkIn=2027-01-05&checkOut=2027-01-06","note":"【1/5-1/6 住1晚 · 停车政策待与酒店确认】近亚龙湾站，价格实惠，自驾进亚龙湾约10-15分钟","id":32,"amap_nav_url":"https://uri.amap.com/navigation?to=109.592007%2C18.280431%2C%E6%9C%88%E9%9A%90%E5%AE%BF%E7%B2%BE%E5%93%81%E6%B0%91%E5%AE%BF%28%E4%B8%89%E4%BA%9A%E4%BA%9A%E9%BE%99%E6%B9%BE%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":4,"type":"300-500档酒店","name":"三亚亚龙湾生命泉泳池度假公寓","addr":"三亚市吉阳区龙溪路11号龙溪悦墅","lat":18.233214,"lng":109.623711,"price":"¥343/晚起","rating":"4.7分(218条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=119719572&checkIn=2027-01-05&checkOut=2027-01-06","note":"【1/5-1/6 住1晚 · 停车政策待与酒店确认】4.7高分，紧邻亚龙湾核心区，小区安静","id":33,"amap_nav_url":"https://uri.amap.com/navigation?to=109.623711%2C18.233214%2C%E4%B8%89%E4%BA%9A%E4%BA%9A%E9%BE%99%E6%B9%BE%E7%94%9F%E5%91%BD%E6%B3%89%E6%B3%B3%E6%B1%A0%E5%BA%A6%E5%81%87%E5%85%AC%E5%AF%93&mode=car&coordinate=gaode&callnative=1"},{"day":4,"type":"300-500档酒店","name":"三亚亚龙湾美光度假酒店","addr":"三亚市吉阳区亚龙湾国家旅游度假区内","lat":18.229791,"lng":109.63096,"price":"¥398/晚起","rating":"4.5分(419条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=691654&checkIn=2027-01-05&checkOut=2027-01-06","note":"【1/5-1/6 住1晚 · 停车政策待与酒店确认】就在亚龙湾度假区内，步行1.3公里可达海滩","id":34,"amap_nav_url":"https://uri.amap.com/navigation?to=109.63096%2C18.229791%2C%E4%B8%89%E4%BA%9A%E4%BA%9A%E9%BE%99%E6%B9%BE%E7%BE%8E%E5%85%89%E5%BA%A6%E5%81%87%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"},{"day":4,"type":"300-500档酒店","name":"三亚亚龙湾·艾琳达ALINDA摩洛哥亲海酒店","addr":"三亚市吉阳区亚龙湾龙塘路1号","lat":18.237977,"lng":109.642903,"price":"¥434/晚起","rating":"4.6分(1,627条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=71566075&checkIn=2027-01-05&checkOut=2027-01-06","note":"【1/5-1/6 住1晚 · 停车政策待与酒店确认】1,627条点评，亚龙湾内高性价比亲海度假酒店","id":35,"amap_nav_url":"https://uri.amap.com/navigation?to=109.642903%2C18.237977%2C%E4%B8%89%E4%BA%9A%E4%BA%9A%E9%BE%99%E6%B9%BE%C2%B7%E8%89%BE%E7%90%B3%E8%BE%BEALINDA%E6%91%A9%E6%B4%9B%E5%93%A5%E4%BA%B2%E6%B5%B7%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"},{"id":110,"day":5,"type":"备选","name":"亚龙湾国际玫瑰谷（顺路可选）","addr":"三亚市吉阳区亚龙湾博后村博后北路9号","lat":18.240413,"lng":109.614742,"note":"紧邻博后村住宿区、距亚龙湾海滩仅5-8分钟；1月正值冬季玫瑰盛花期，平地花海配电瓶车，无需预约，长辈赏花拍照省力","amap_nav_url":"https://uri.amap.com/navigation?to=109.614742%2C18.240413%2C%E4%BA%9A%E9%BE%99%E6%B9%BE%E5%9B%BD%E9%99%85%E7%8E%AB%E7%91%B0%E8%B0%B7&mode=car&coordinate=gaode&callnative=1"},{"day":5,"type":"景点","name":"亚龙湾海滩","addr":"三亚市吉阳区亚龙湾","lat":18.222528,"lng":109.628129,"note":"上午海边散步停留1-2小时，沙质细腻平坦","id":36,"amap_nav_url":"https://uri.amap.com/navigation?to=109.628129%2C18.222528%2C%E4%BA%9A%E9%BE%99%E6%B9%BE%E6%B5%B7%E6%BB%A9&mode=car&coordinate=gaode&callnative=1"},{"day":5,"type":"备选","name":"太阳湾公路","addr":"三亚市吉阳区太阳湾路","lat":18.212234,"lng":109.613065,"note":"体力允许再顺路看海，停车以现场管理为准","id":37,"amap_nav_url":"https://uri.amap.com/navigation?to=109.613065%2C18.212234%2C%E5%A4%AA%E9%98%B3%E6%B9%BE%E5%85%AC%E8%B7%AF&mode=car&coordinate=gaode&callnative=1"},{"day":5,"type":"备选","name":"后海村外围","addr":"三亚市海棠区滕海社区","lat":18.27298,"lng":109.729751,"note":"下午短暂停留，不建议住村里","id":38,"amap_nav_url":"https://uri.amap.com/navigation?to=109.729751%2C18.27298%2C%E5%90%8E%E6%B5%B7%E6%9D%91%E5%A4%96%E5%9B%B4&mode=car&coordinate=gaode&callnative=1"},{"day":5,"type":"美食小吃","name":"林旺夜市 & 林旺美食街","addr":"三亚市海棠区林旺大道","lat":18.3084,"lng":109.703,"note":"海棠湾平价吃饭首选：粉汤、炒粉、清补凉、家常热炒、热带水果","id":39,"amap_nav_url":"https://uri.amap.com/navigation?to=109.703%2C18.3084%2C%E6%9E%97%E6%97%BA%E5%A4%9C%E5%B8%82+%26+%E6%9E%97%E6%97%BA%E7%BE%8E%E9%A3%9F%E8%A1%97&mode=car&coordinate=gaode&callnative=1"},{"day":5,"type":"超市补给","name":"海棠湾林旺农贸市场 & 周边超市","addr":"三亚市海棠区林旺大道","lat":18.3095,"lng":109.7038,"note":"海棠湾平价补给水果、零食和饮用水，价格比海边酒店便宜很多","id":40,"amap_nav_url":"https://uri.amap.com/navigation?to=109.7038%2C18.3095%2C%E6%B5%B7%E6%A3%A0%E6%B9%BE%E6%9E%97%E6%97%BA%E5%86%9C%E8%B4%B8%E5%B8%82%E5%9C%BA+%26+%E5%91%A8%E8%BE%B9%E8%B6%85%E5%B8%82&mode=car&coordinate=gaode&callnative=1"},{"day":5,"type":"雨天室内","name":"三亚国际免税城（雨天室内首选）","addr":"三亚市海棠区海棠北路118号","lat":18.3936,"lng":109.7475,"note":"海棠湾极佳雨天备选：超大室内商业综合体、空调电梯、餐饮齐全，老人逛起来不累","id":41,"amap_nav_url":"https://uri.amap.com/navigation?to=109.7475%2C18.3936%2C%E4%B8%89%E4%BA%9A%E5%9B%BD%E9%99%85%E5%85%8D%E7%A8%8E%E5%9F%8E%EF%BC%88%E9%9B%A8%E5%A4%A9%E5%AE%A4%E5%86%85%E9%A6%96%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":5,"type":"200-300档酒店","name":"三亚棠花源民宿(海棠湾三亚免税店)","addr":"三亚市海棠区龙海风情小镇M2-18","lat":18.379846,"lng":109.734446,"price":"¥163/晚起","rating":"4.9分(94条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=29575090&checkIn=2027-01-06&checkOut=2027-01-07","note":"【1/6-1/7 住1晚 · 停车政策待与酒店确认】4.9高分，龙海风情小镇周边安静好停车，去海棠湾和免税城近","id":42,"amap_nav_url":"https://uri.amap.com/navigation?to=109.734446%2C18.379846%2C%E4%B8%89%E4%BA%9A%E6%A3%A0%E8%8A%B1%E6%BA%90%E6%B0%91%E5%AE%BF%28%E6%B5%B7%E6%A3%A0%E6%B9%BE%E4%B8%89%E4%BA%9A%E5%85%8D%E7%A8%8E%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":5,"type":"200-300档酒店","name":"佳和酒店(海棠湾免税城店)","addr":"三亚市海棠区新居民路84号","lat":18.380469,"lng":109.731126,"price":"¥217/晚起","rating":"4.6分(370条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=102630376&checkIn=2027-01-06&checkOut=2027-01-07","note":"【1/6-1/7 住1晚 · 停车政策待与酒店确认】正规酒店点评多(370条)，吃住配套方便","id":43,"amap_nav_url":"https://uri.amap.com/navigation?to=109.731126%2C18.380469%2C%E4%BD%B3%E5%92%8C%E9%85%92%E5%BA%97%28%E6%B5%B7%E6%A3%A0%E6%B9%BE%E5%85%8D%E7%A8%8E%E5%9F%8E%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":5,"type":"300-500档酒店","name":"海棠湾养生谷度假公寓","addr":"三亚市海棠区恒大养生谷商业街2栋103","lat":18.304302,"lng":109.714625,"price":"¥314/晚起","rating":"4.8分(358条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=69459782&checkIn=2027-01-06&checkOut=2027-01-07","note":"【1/6-1/7 住1晚 · 停车政策待与酒店确认】林旺南路旁电梯小区，4.8高分，紧邻海棠湾和林旺夜市","id":44,"amap_nav_url":"https://uri.amap.com/navigation?to=109.714625%2C18.304302%2C%E6%B5%B7%E6%A3%A0%E6%B9%BE%E5%85%BB%E7%94%9F%E8%B0%B7%E5%BA%A6%E5%81%87%E5%85%AC%E5%AF%93&mode=car&coordinate=gaode&callnative=1"},{"day":5,"type":"300-500档酒店","name":"三亚海棠湾长悦度假酒店","addr":"三亚市海棠区林旺南路16号","lat":18.305466,"lng":109.716743,"price":"¥368/晚起","rating":"4.5分(1,950条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=122846438&checkIn=2027-01-06&checkOut=2027-01-07","note":"【1/6-1/7 住1晚 · 停车政策待与酒店确认】1,950条点评正规度假酒店，林旺南路位置极好","id":45,"amap_nav_url":"https://uri.amap.com/navigation?to=109.716743%2C18.305466%2C%E4%B8%89%E4%BA%9A%E6%B5%B7%E6%A3%A0%E6%B9%BE%E9%95%BF%E6%82%A6%E5%BA%A6%E5%81%87%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"},{"day":5,"type":"300-500档酒店","name":"三亚海棠湾漫云精品海景度假公寓","addr":"三亚市海棠区海棠北路2号三亚财经国际论坛中心主楼33A08","lat":18.318695,"lng":109.731477,"price":"¥468/晚起","rating":"4.8分(3,087条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=112354678&checkIn=2027-01-06&checkOut=2027-01-07","note":"【1/6-1/7 住1晚 · 停车政策待与酒店确认】3,087条点评4.8超高分！海棠北路一线高层海景公寓","id":46,"amap_nav_url":"https://uri.amap.com/navigation?to=109.731477%2C18.318695%2C%E4%B8%89%E4%BA%9A%E6%B5%B7%E6%A3%A0%E6%B9%BE%E6%BC%AB%E4%BA%91%E7%B2%BE%E5%93%81%E6%B5%B7%E6%99%AF%E5%BA%A6%E5%81%87%E5%85%AC%E5%AF%93&mode=car&coordinate=gaode&callnative=1"},{"day":6,"type":"景点","name":"陵水清水湾 & 自由灯塔","addr":"陵水黎族自治县英州镇清水湾","lat":18.390129,"lng":109.881973,"note":"沙滩平缓适合老人散步，傍晚看晚霞、次日清晨看日出；灯塔外围视现场管理参观","id":47,"amap_nav_url":"https://uri.amap.com/navigation?to=109.881973%2C18.390129%2C%E9%99%B5%E6%B0%B4%E6%B8%85%E6%B0%B4%E6%B9%BE+%26+%E8%87%AA%E7%94%B1%E7%81%AF%E5%A1%94&mode=car&coordinate=gaode&callnative=1"},{"day":6,"type":"美食小吃","name":"英州农贸市场周边小吃","addr":"陵水黎族自治县英州镇英海大道","lat":18.4228,"lng":109.8588,"note":"推荐：陵水酸粉、椰子饭、本地白切鸭/家常菜，以及农贸市场现买新鲜热带水果","id":48,"amap_nav_url":"https://uri.amap.com/navigation?to=109.8588%2C18.4228%2C%E8%8B%B1%E5%B7%9E%E5%86%9C%E8%B4%B8%E5%B8%82%E5%9C%BA%E5%91%A8%E8%BE%B9%E5%B0%8F%E5%90%83&mode=car&coordinate=gaode&callnative=1"},{"day":6,"type":"超市补给","name":"【主力补给2】陵水英州农贸市场 & 雅都荟商超","addr":"陵水黎族自治县英州镇英海大道/清水湾大道","lat":18.4232,"lng":109.8595,"note":"中段主力补给：镇区好停车，热带水果新鲜便宜，补充饮用水、牛奶和香水湾路上零食","id":49,"amap_nav_url":"https://uri.amap.com/navigation?to=109.8595%2C18.4232%2C%E3%80%90%E4%B8%BB%E5%8A%9B%E8%A1%A5%E7%BB%992%E3%80%91%E9%99%B5%E6%B0%B4%E8%8B%B1%E5%B7%9E%E5%86%9C%E8%B4%B8%E5%B8%82%E5%9C%BA+%26+%E9%9B%85%E9%83%BD%E8%8D%9F%E5%95%86%E8%B6%85&mode=car&coordinate=gaode&callnative=1"},{"day":6,"type":"200-300档酒店","name":"品至酒店(陵水清水湾店)","addr":"陵水黎族自治县英州镇英赤中路英州村108号","lat":18.415925,"lng":109.852937,"price":"¥171/晚起","rating":"4.8分(550条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=124700879&checkIn=2027-01-07&checkOut=2027-01-08","note":"【1/7-1/8 住1晚 · 停车政策待与酒店确认】550条点评4.8高分，英州镇生活区，吃饭买水果方便","id":50,"amap_nav_url":"https://uri.amap.com/navigation?to=109.852937%2C18.415925%2C%E5%93%81%E8%87%B3%E9%85%92%E5%BA%97%28%E9%99%B5%E6%B0%B4%E6%B8%85%E6%B0%B4%E6%B9%BE%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":6,"type":"200-300档酒店","name":"云栖邸酒店(陵水清水湾店)","addr":"陵水黎族自治县英州镇英海大道278号","lat":18.430201,"lng":109.856946,"price":"¥208/晚起","rating":"4.8分(44条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=135997917&checkIn=2027-01-07&checkOut=2027-01-08","note":"【1/7-1/8 住1晚 · 停车政策待与酒店确认】较新酒店4.8分，近英州农贸市场，开车去清水湾约8分钟","id":51,"amap_nav_url":"https://uri.amap.com/navigation?to=109.856946%2C18.430201%2C%E4%BA%91%E6%A0%96%E9%82%B8%E9%85%92%E5%BA%97%28%E9%99%B5%E6%B0%B4%E6%B8%85%E6%B0%B4%E6%B9%BE%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":6,"type":"200-300档酒店","name":"城市便捷酒店(陵水英州清水湾店)","addr":"陵水黎族自治县英州镇英海大道59号","lat":18.423198,"lng":109.858772,"price":"¥258/晚起","rating":"4.5分(434条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=124199038&checkIn=2027-01-07&checkOut=2027-01-08","note":"【1/7-1/8 住1晚 · 停车政策待与酒店确认】连锁酒店标准稳定（有电梯、24小时前台），带老人住更省心","id":52,"amap_nav_url":"https://uri.amap.com/navigation?to=109.858772%2C18.423198%2C%E5%9F%8E%E5%B8%82%E4%BE%BF%E6%8D%B7%E9%85%92%E5%BA%97%28%E9%99%B5%E6%B0%B4%E8%8B%B1%E5%B7%9E%E6%B8%85%E6%B0%B4%E6%B9%BE%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":6,"type":"300-500档酒店","name":"陵水半夏SEAVIEW RESORT海景酒店(清水湾店)","addr":"陵水黎族自治县新村清水湾四路海境新天N5栋","lat":18.416359,"lng":109.918999,"price":"¥319/晚起","rating":"4.7分(737条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=123433570&checkIn=2027-01-07&checkOut=2027-01-08","note":"【1/7-1/8 住1晚 · 停车政策待与酒店确认】737条点评4.7分，紧邻雅居乐清水湾沙滩，电梯海景房","id":53,"amap_nav_url":"https://uri.amap.com/navigation?to=109.918999%2C18.416359%2C%E9%99%B5%E6%B0%B4%E5%8D%8A%E5%A4%8FSEAVIEW+RESORT%E6%B5%B7%E6%99%AF%E9%85%92%E5%BA%97%28%E6%B8%85%E6%B0%B4%E6%B9%BE%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":6,"type":"300-500档酒店","name":"陵水清水湾岭海酒店(东榕雅都荟环球美食店)","addr":"陵水黎族自治县清水湾大道雅都荟商业街7栋","lat":18.416428,"lng":109.91562,"price":"¥436/晚起","rating":"4.8分(980条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=129926205&checkIn=2027-01-07&checkOut=2027-01-08","note":"【1/7-1/8 住1晚 · 停车政策待与酒店确认】980条点评4.8高分，楼下就是雅都荟商业街美食区，下雨天吃饭也方便","id":54,"amap_nav_url":"https://uri.amap.com/navigation?to=109.91562%2C18.416428%2C%E9%99%B5%E6%B0%B4%E6%B8%85%E6%B0%B4%E6%B9%BE%E5%B2%AD%E6%B5%B7%E9%85%92%E5%BA%97%28%E4%B8%9C%E6%A6%95%E9%9B%85%E9%83%BD%E8%8D%9F%E7%8E%AF%E7%90%83%E7%BE%8E%E9%A3%9F%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"id":111,"day":7,"type":"景点","name":"海南疍家博物馆（免费全室内）","addr":"陵水黎族自治县新村镇疏港大道","lat":18.417224,"lng":109.979375,"note":"紧邻新村港！全国首座疍家主题综合博物馆，全室内恒温好走，雨天亦极佳；免费但需在“海南疍家博物馆”公众号实名预约（周一闭馆，Day 7周五开放）","amap_nav_url":"https://uri.amap.com/navigation?to=109.979375%2C18.417224%2C%E6%B5%B7%E5%8D%97%E7%96%8D%E5%AE%B6%E5%8D%9A%E7%89%A9%E9%A6%86&mode=car&coordinate=gaode&callnative=1"},{"day":7,"type":"景点","name":"陵水新村港/新村镇","addr":"陵水黎族自治县新村镇疏港大道","lat":18.416376,"lng":109.979899,"note":"距海南疍家博物馆仅几百米，参观完博物馆顺路看渔排港湾、吃陵水酸粉，不赶南湾猴岛","id":55,"amap_nav_url":"https://uri.amap.com/navigation?to=109.979899%2C18.416376%2C%E9%99%B5%E6%B0%B4%E6%96%B0%E6%9D%91%E6%B8%AF%2F%E6%96%B0%E6%9D%91%E9%95%87&mode=car&coordinate=gaode&callnative=1"},{"day":7,"type":"美食小吃","name":"新村镇陵水酸粉 & 码头海鲜家常菜","addr":"陵水黎族自治县新村镇解放路/码头一带","lat":18.4185,"lng":109.9785,"note":"必吃正宗陵水酸粉（可嘱咐老板少辣/免辣），午饭可在码头边选明码标价小馆吃白灼虾、清蒸鱼","id":56,"amap_nav_url":"https://uri.amap.com/navigation?to=109.9785%2C18.4185%2C%E6%96%B0%E6%9D%91%E9%95%87%E9%99%B5%E6%B0%B4%E9%85%B8%E7%B2%89+%26+%E7%A0%81%E5%A4%B4%E6%B5%B7%E9%B2%9C%E5%AE%B6%E5%B8%B8%E8%8F%9C&mode=car&coordinate=gaode&callnative=1"},{"id":121,"day":7,"type":"景点","name":"香水湾旅游度假区（1/8 住宿片区）","addr":"陵水黎族自治县光坡镇香水湾B区N-20号","lat":18.535436,"lng":110.111783,"note":"这里是度假区参考点，不是酒店或沙滩停车入口。入住请导航到所订酒店，问前台最近的开放海滩入口；下午或次晨步行看海即可。","amap_nav_url":"https://www.amap.com/place/B0IKVRI25R"},{"day":7,"type":"200-300档酒店","name":"Moment·拾光小院（陵水香水湾店）","addr":"陵水黎族自治县坡尾村香水湾大道万游生活超市东南50米","lat":18.558464,"lng":110.139295,"price":"¥177/晚起","rating":"4.8分","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=115058820&checkIn=2027-01-08&checkOut=2027-01-09","note":"【1/8-1/9 住1晚 · 停车政策待与酒店确认】靠近坡尾村生活超市，订前确认电梯或一楼房。","id":57,"amap_nav_url":"https://uri.amap.com/navigation?to=110.139295%2C18.558464%2CMoment%C2%B7%E6%8B%BE%E5%85%89%E5%B0%8F%E9%99%A2%EF%BC%88%E9%99%B5%E6%B0%B4%E9%A6%99%E6%B0%B4%E6%B9%BE%E5%BA%97%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":7,"type":"300-500档酒店","name":"陵水之洲海景酒店（环岛旅游公路香水湾店）","addr":"陵水黎族自治县光坡镇最美公路富力湾S区1楼","lat":18.506952,"lng":110.099284,"price":"¥369/晚起","rating":"4.7分","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=135313533&checkIn=2027-01-08&checkOut=2027-01-09","note":"【1/8-1/9 住1晚 · 停车政策待与酒店确认】近水口大桥，订前确认到海边的步行路线。","id":59,"amap_nav_url":"https://uri.amap.com/navigation?to=110.099284%2C18.506952%2C%E9%99%B5%E6%B0%B4%E4%B9%8B%E6%B4%B2%E6%B5%B7%E6%99%AF%E9%85%92%E5%BA%97%EF%BC%88%E7%8E%AF%E5%B2%9B%E6%97%85%E6%B8%B8%E5%85%AC%E8%B7%AF%E9%A6%99%E6%B0%B4%E6%B9%BE%E5%BA%97%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":8,"type":"备选","name":"分界洲岛游客中心","addr":"陵水黎族自治县东线高速牛岭出口，分界洲岛陆地码头1号停车场","lat":18.587472,"lng":110.179626,"note":"从香水湾退房后，若此前未上岛、当天开航且长辈适合乘船，可用分界洲岛替换日月湾；下岛直接去石梅湾。","id":61,"amap_nav_url":"https://uri.amap.com/navigation?to=110.179626%2C18.587472%2C%E5%88%86%E7%95%8C%E6%B4%B2%E5%B2%9B%E6%99%AF%E5%8C%BA1%E5%8F%B7%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"},{"id":112,"day":8,"type":"景点","name":"日月湾椰林海滨公路（顺路观景）","addr":"万宁市礼纪镇日月湾海门游览区","lat":18.626002,"lng":110.215086,"note":"香水湾去石梅湾途中可绕到海门看椰林海浪，正规停车后短停15～20分钟；不必下车，累了直接去酒店。","amap_nav_url":"https://uri.amap.com/navigation?to=110.215086%2C18.626002%2C%E6%97%A5%E6%9C%88%E6%B9%BE%E6%B5%B7%E9%97%A8%E6%B8%B8%E8%A7%88%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"},{"day":8,"type":"景点","name":"石梅湾海滩（清晨看日出）","addr":"万宁市礼纪镇石梅湾","lat":18.670349,"lng":110.266305,"note":"石梅湾连住两晚，下午可从住处散步看海；清晨有精神再看日出。","id":70,"amap_nav_url":"https://uri.amap.com/navigation?to=110.266305%2C18.670349%2C%E7%9F%B3%E6%A2%85%E6%B9%BE%E6%B5%B7%E6%BB%A9%EF%BC%88%E6%B8%85%E6%99%A8%E7%9C%8B%E6%97%A5%E5%87%BA%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":8,"type":"美食小吃","name":"石梅湾九里商业街（海南家常菜/后安粉）","addr":"万宁市礼纪镇华润石梅湾九里商业街","lat":18.6736,"lng":110.2898,"note":"周边停车方便，有后安粉（万宁特色，胡椒猪骨汤米粉，暖胃不辣）、清补凉及家常炒菜","id":71,"amap_nav_url":"https://uri.amap.com/navigation?to=110.2898%2C18.6736%2C%E7%9F%B3%E6%A2%85%E6%B9%BE%E4%B9%9D%E9%87%8C%E5%95%86%E4%B8%9A%E8%A1%97%EF%BC%88%E6%B5%B7%E5%8D%97%E5%AE%B6%E5%B8%B8%E8%8F%9C%2F%E5%90%8E%E5%AE%89%E7%B2%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":8,"type":"雨天室内","name":"石梅湾凤凰九里书屋（雨天室内备选）","addr":"万宁市礼纪镇石梅湾海边","lat":18.6712,"lng":110.2818,"note":"海南最美海边书屋，下雨天带老人在室内喝茶看书听海浪非常惬意","id":72,"amap_nav_url":"https://uri.amap.com/navigation?to=110.2818%2C18.6712%2C%E7%9F%B3%E6%A2%85%E6%B9%BE%E5%87%A4%E5%87%B0%E4%B9%9D%E9%87%8C%E4%B9%A6%E5%B1%8B%EF%BC%88%E9%9B%A8%E5%A4%A9%E5%AE%A4%E5%86%85%E5%A4%87%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":8,"type":"200-300档酒店","name":"半山度海景美宿(万宁石梅湾店)","addr":"万宁市礼纪镇石梅湾九里三期1号楼2单元901号","lat":18.669008,"lng":110.289867,"price":"¥249/晚起","rating":"4.7分(1,371条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=114953818&checkIn=2027-01-09&checkOut=2027-01-12","note":"【1/9-1/11 连住2晚 · 停车政策待与酒店确认】1,371条点评4.7分，华润九里成熟电梯社区，距石梅湾驾车不到1公里","id":73,"amap_nav_url":"https://uri.amap.com/navigation?to=110.289867%2C18.669008%2C%E5%8D%8A%E5%B1%B1%E5%BA%A6%E6%B5%B7%E6%99%AF%E7%BE%8E%E5%AE%BF%28%E4%B8%87%E5%AE%81%E7%9F%B3%E6%A2%85%E6%B9%BE%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":8,"type":"200-300档酒店","name":"与海时光民宿(万宁石梅湾店)","addr":"万宁市礼纪镇石梅村委会乌石村231号","lat":18.665897,"lng":110.264714,"price":"¥162/晚起","rating":"4.8分(140条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=124322349&checkIn=2027-01-09&checkOut=2027-01-12","note":"【1/9-1/11 连住2晚 · 停车政策待与酒店确认】4.8高分，安静实惠，开车到石梅湾海边约5分钟","id":74,"amap_nav_url":"https://uri.amap.com/navigation?to=110.264714%2C18.665897%2C%E4%B8%8E%E6%B5%B7%E6%97%B6%E5%85%89%E6%B0%91%E5%AE%BF%28%E4%B8%87%E5%AE%81%E7%9F%B3%E6%A2%85%E6%B9%BE%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":8,"type":"300-500档酒店","name":"九里臻选海景度假美宿(万宁石梅湾店)","addr":"万宁市礼纪镇海田路8号石梅湾九里6期","lat":18.667637,"lng":110.267215,"price":"¥314/晚起","rating":"4.5分(220条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=132983478&checkIn=2027-01-09&checkOut=2027-01-12","note":"【1/9-1/11 连住2晚 · 停车政策待与酒店确认】华润九里电梯社区海景美宿，紧邻石梅湾","id":75,"amap_nav_url":"https://uri.amap.com/navigation?to=110.267215%2C18.667637%2C%E4%B9%9D%E9%87%8C%E8%87%BB%E9%80%89%E6%B5%B7%E6%99%AF%E5%BA%A6%E5%81%87%E7%BE%8E%E5%AE%BF%28%E4%B8%87%E5%AE%81%E7%9F%B3%E6%A2%85%E6%B9%BE%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":8,"type":"300-500档酒店","name":"XISU喜宿・屿海之约民宿(万宁石梅湾环岛旅游公路店)","addr":"万宁市礼纪镇乌石村四队0358号","lat":18.667064,"lng":110.264473,"price":"¥428/晚起","rating":"4.8分(672条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=125363489&checkIn=2027-01-09&checkOut=2027-01-12","note":"【1/9-1/11 连住2晚 · 停车政策待与酒店确认】672条点评4.8高分，设计感强、评价极稳","id":76,"amap_nav_url":"https://uri.amap.com/navigation?to=110.264473%2C18.667064%2CXISU%E5%96%9C%E5%AE%BF%E3%83%BB%E5%B1%BF%E6%B5%B7%E4%B9%8B%E7%BA%A6%E6%B0%91%E5%AE%BF%28%E4%B8%87%E5%AE%81%E7%9F%B3%E6%A2%85%E6%B9%BE%E7%8E%AF%E5%B2%9B%E6%97%85%E6%B8%B8%E5%85%AC%E8%B7%AF%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":8,"type":"300-500档酒店","name":"White Space留白|见野度假民宿(万宁石梅湾店)","addr":"万宁市礼纪镇石梅村委会乌石村六队42号","lat":18.660536,"lng":110.258145,"price":"¥428/晚起","rating":"4.8分(200条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=135423493&checkIn=2027-01-09&checkOut=2027-01-12","note":"【1/9-1/11 连住2晚 · 停车政策待与酒店确认】4.8高分精品度假民宿，靠近石梅湾环岛公路","id":77,"amap_nav_url":"https://uri.amap.com/navigation?to=110.258145%2C18.660536%2CWhite+Space%E7%95%99%E7%99%BD%7C%E8%A7%81%E9%87%8E%E5%BA%A6%E5%81%87%E6%B0%91%E5%AE%BF%28%E4%B8%87%E5%AE%81%E7%9F%B3%E6%A2%85%E6%B9%BE%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":9,"type":"景点","name":"兴隆热带植物园","addr":"万宁市兴隆华侨旅游经济区","lat":18.733095,"lng":110.196438,"note":"从石梅湾凤凰九里书屋到植物园停车场单程约17公里，按20～35分钟安排，停车另算。可乘观光车；与巴厘村择一为主。","id":69,"amap_nav_url":"https://uri.amap.com/navigation?to=110.196438%2C18.733095%2C%E5%85%B4%E9%9A%86%E7%83%AD%E5%B8%A6%E6%A4%8D%E7%89%A9%E5%9B%AD&mode=car&coordinate=gaode&callnative=1"},{"id":113,"day":9,"type":"备选","name":"兴隆巴厘村（归侨南洋风情）","addr":"万宁市兴隆华侨农场工业大道合口旅游区1号","lat":18.728437,"lng":110.205908,"note":"距兴隆镇老爸茶和热带植物园仅约5分钟；印尼巴厘与归侨文化主题园，平缓紧凑无需电瓶车，步行1-1.5小时，现场或OTA购票免预约","amap_nav_url":"https://uri.amap.com/navigation?to=110.205908%2C18.728437%2C%E4%B8%87%E5%AE%81%E5%B7%B4%E5%8E%98%E6%9D%91&mode=car&coordinate=gaode&callnative=1"},{"day":9,"type":"美食小吃","name":"兴隆南洋风味（老店）","addr":"万宁市兴隆生中路32号","lat":18.74837,"lng":110.20598,"note":"从石梅湾凤凰九里书屋到兴隆镇中心（南洋风味老店一带）单程约15公里。游兴隆当天在镇上吃午饭，下午回石梅湾。","id":62,"amap_nav_url":"https://uri.amap.com/navigation?to=110.20598%2C18.74837%2C%E5%85%B4%E9%9A%86%E5%8D%97%E6%B4%8B%E9%A3%8E%E5%91%B3%EF%BC%88%E8%80%81%E5%BA%97%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":9,"type":"美食小吃","name":"兴隆归侨老爸茶餐厅（雨天绝佳去处）","addr":"万宁市兴隆工业大道（归侨酒店楼下）","lat":18.74595,"lng":110.21358,"note":"从凤凰九里书屋驾车约14公里；放在植物园或巴厘村之后，午饭或喝茶后回石梅湾，不必另跑一趟。","id":63,"amap_nav_url":"https://uri.amap.com/navigation?to=110.21358%2C18.74595%2C%E5%85%B4%E9%9A%86%E5%BD%92%E4%BE%A8%E8%80%81%E7%88%B8%E8%8C%B6%E9%A4%90%E5%8E%85%EF%BC%88%E9%9B%A8%E5%A4%A9%E7%BB%9D%E4%BD%B3%E5%8E%BB%E5%A4%84%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":9,"type":"超市补给","name":"万宁兴隆镇中心超市/农贸市场","addr":"万宁市兴隆镇兴生中路一带","lat":18.749,"lng":110.2075,"note":"可补给日常饮水、牛奶，顺便买当地正宗兴隆咖啡粉和胡椒粉","id":64,"amap_nav_url":"https://uri.amap.com/navigation?to=110.2075%2C18.749%2C%E4%B8%87%E5%AE%81%E5%85%B4%E9%9A%86%E9%95%87%E4%B8%AD%E5%BF%83%E8%B6%85%E5%B8%82%2F%E5%86%9C%E8%B4%B8%E5%B8%82%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"},{"id":114,"day":11,"type":"备选","name":"万宁桥海牧场（顺路田园可选）","addr":"万宁市礼纪镇桥海村","lat":18.676012,"lng":110.329179,"note":"退房北上博鳌时可与神州半岛灯塔择一短停。田园草甸雨后泥泞，直接跳过。","amap_nav_url":"https://uri.amap.com/search?keyword=%E6%A1%A5%E6%B5%B7%E7%89%A7%E5%9C%BA&city=%E4%B8%87%E5%AE%81&callnative=1"},{"id":115,"day":11,"type":"备选","name":"神州半岛灯塔（顺路备选）","addr":"万宁市东澳镇神州半岛旅游度假区","lat":18.67372,"lng":110.350942,"note":"地图标记和驾车导航指向度假区停车场，不是塔下。到场还要接驳或步行，老人可在海滩远观；与桥海牧场择一即可。","amap_nav_url":"https://uri.amap.com/navigation?to=110.350942%2C18.67372%2C%E7%A5%9E%E5%B7%9E%E5%8D%8A%E5%B2%9B%E6%97%85%E6%B8%B8%E5%BA%A6%E5%81%87%E5%8C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"},{"id":116,"day":11,"type":"景点","name":"蔡家宅（留客村·海南侨乡第一宅）","addr":"琼海市博鳌镇留客村8号","lat":19.132118,"lng":110.535082,"note":"石梅湾去博鳌顺路拐入，距博鳌镇约15分钟；1934年南洋华侨合院大宅（国保单位），清幽平缓逛45分钟，免预约，门票以村口当日公示为准","amap_nav_url":"https://uri.amap.com/search?keyword=%E8%94%A1%E5%AE%B6%E5%AE%85&city=%E7%90%BC%E6%B5%B7&callnative=1"},{"day":11,"type":"景点","name":"琼海博鳌镇（含论坛会址外围）","addr":"琼海市博鳌镇","lat":19.162072,"lng":110.585814,"note":"下午游博鳌镇、论坛会址外围或海边；玉带滩需乘船不作固定安排","id":78,"amap_nav_url":"https://uri.amap.com/navigation?to=110.585814%2C19.162072%2C%E7%90%BC%E6%B5%B7%E5%8D%9A%E9%B3%8C%E9%95%87%EF%BC%88%E5%90%AB%E8%AE%BA%E5%9D%9B%E4%BC%9A%E5%9D%80%E5%A4%96%E5%9B%B4%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":11,"type":"美食小吃","name":"博鳌老街/海滨路小吃（琼海杂粮/清补凉）","addr":"琼海市博鳌镇海滨路一带","lat":19.1639,"lng":110.59,"note":"琼海是海南杂粮小吃之乡：推荐鸡屎藤粑仔、芒果肠粉、草寮咖啡/老爸茶、椰奶清补凉","id":79,"amap_nav_url":"https://uri.amap.com/navigation?to=110.59%2C19.1639%2C%E5%8D%9A%E9%B3%8C%E8%80%81%E8%A1%97%2F%E6%B5%B7%E6%BB%A8%E8%B7%AF%E5%B0%8F%E5%90%83%EF%BC%88%E7%90%BC%E6%B5%B7%E6%9D%82%E7%B2%AE%2F%E6%B8%85%E8%A1%A5%E5%87%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":11,"type":"200-300档酒店","name":"海岛故事海景度假公寓","addr":"琼海市博鳌镇玉带路博鳌玉带湾C栋805室","lat":19.164265,"lng":110.589986,"price":"¥176/晚起","rating":"4.7分(391条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=120453304&checkIn=2027-01-12&checkOut=2027-01-13","note":"【1/11-1/12 住1晚 · 停车政策待与酒店确认】391条点评4.7分，电梯海景公寓，靠近海的故事和博鳌镇中心","id":80,"amap_nav_url":"https://uri.amap.com/navigation?to=110.589986%2C19.164265%2C%E6%B5%B7%E5%B2%9B%E6%95%85%E4%BA%8B%E6%B5%B7%E6%99%AF%E5%BA%A6%E5%81%87%E5%85%AC%E5%AF%93&mode=car&coordinate=gaode&callnative=1"},{"day":11,"type":"300-500档酒店","name":"博鳌红石滩海景度假酒店","addr":"琼海市博鳌镇环岛旅游公路琼海支线博鳌海天盛宴","lat":19.200639,"lng":110.611401,"price":"¥305/晚起","rating":"4.7分(480条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=130922193&checkIn=2027-01-12&checkOut=2027-01-13","note":"【1/11-1/12 住1晚 · 停车政策待与酒店确认】480条点评4.7分，就在红石滩海边，次日去南海博物馆仅约5分钟车程","id":81,"amap_nav_url":"https://uri.amap.com/navigation?to=110.611401%2C19.200639%2C%E5%8D%9A%E9%B3%8C%E7%BA%A2%E7%9F%B3%E6%BB%A9%E6%B5%B7%E6%99%AF%E5%BA%A6%E5%81%87%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"},{"day":11,"type":"300-500档酒店","name":"琼海博鳌道纪海景大酒店","addr":"琼海市博鳌镇滨海大道","lat":19.183688,"lng":110.595428,"price":"¥338/晚起","rating":"4.6分(2,248条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=1738730&checkIn=2027-01-12&checkOut=2027-01-13","note":"【1/11-1/12 住1晚 · 停车政策待与酒店确认】2,248条点评老牌海景大酒店，设施规范、电梯停车省心","id":82,"amap_nav_url":"https://uri.amap.com/navigation?to=110.595428%2C19.183688%2C%E7%90%BC%E6%B5%B7%E5%8D%9A%E9%B3%8C%E9%81%93%E7%BA%AA%E6%B5%B7%E6%99%AF%E5%A4%A7%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"},{"day":11,"type":"300-500档酒店","name":"琼海博鳌伽澜海景酒店","addr":"琼海市博鳌镇鳌庄路1号","lat":19.171013,"lng":110.59176,"price":"¥343/晚起","rating":"4.7分(475条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=80601370&checkIn=2027-01-12&checkOut=2027-01-13","note":"【1/11-1/12 住1晚 · 停车政策待与酒店确认】475条点评4.7分海景酒店，近海的故事一条街","id":83,"amap_nav_url":"https://uri.amap.com/navigation?to=110.59176%2C19.171013%2C%E7%90%BC%E6%B5%B7%E5%8D%9A%E9%B3%8C%E4%BC%BD%E6%BE%9C%E6%B5%B7%E6%99%AF%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"},{"day":12,"type":"景点","name":"中国（海南）南海博物馆（全室内恒温）","addr":"琼海市潭门镇博物馆路1号","lat":19.227697,"lng":110.606434,"note":"1月13日周三参观，通常避开周一闭馆；提前确认馆方开放时间和预约，室内有电梯。","id":84,"amap_nav_url":"https://uri.amap.com/navigation?to=110.606434%2C19.227697%2C%E4%B8%AD%E5%9B%BD%EF%BC%88%E6%B5%B7%E5%8D%97%EF%BC%89%E5%8D%97%E6%B5%B7%E5%8D%9A%E7%89%A9%E9%A6%86%EF%BC%88%E5%85%A8%E5%AE%A4%E5%86%85%E6%81%92%E6%B8%A9%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":12,"type":"美食小吃","name":"潭门镇渔港海鲜家常菜","addr":"琼海市潭门镇富港街/中心渔港一带","lat":19.24169,"lng":110.61694,"note":"逛完南海博物馆开车5分钟即达，推荐海鲜粥、清蒸石斑/白灼虾，明码标价适合午餐","id":85,"amap_nav_url":"https://uri.amap.com/navigation?to=110.61694%2C19.24169%2C%E6%BD%AD%E9%97%A8%E9%95%87%E6%B8%94%E6%B8%AF%E6%B5%B7%E9%B2%9C%E5%AE%B6%E5%B8%B8%E8%8F%9C&mode=car&coordinate=gaode&callnative=1"},{"day":12,"type":"超市补给","name":"文昌旺佳旺超市（文城镇）","addr":"文昌市文城镇文建路一带","lat":19.6115,"lng":110.7565,"note":"海南本土大型连锁超市，好停车、明码标价，适合后半程补给","id":86,"amap_nav_url":"https://uri.amap.com/navigation?to=110.7565%2C19.6115%2C%E6%96%87%E6%98%8C%E6%97%BA%E4%BD%B3%E6%97%BA%E8%B6%85%E5%B8%82%EF%BC%88%E6%96%87%E5%9F%8E%E9%95%87%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":12,"type":"200-300档酒店","name":"文府海岸国际酒店","addr":"文昌市文城镇文府路73号","lat":19.540475,"lng":110.800294,"price":"¥262/晚起","rating":"4.7分(540条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=133538578&checkIn=2027-01-13&checkOut=2027-01-14","note":"【1/12-1/13 住1晚 · 停车政策待与酒店确认】540条点评4.7分，正规酒店设施完善，近高隆湾海边栈道","id":87,"amap_nav_url":"https://uri.amap.com/navigation?to=110.800294%2C19.540475%2C%E6%96%87%E5%BA%9C%E6%B5%B7%E5%B2%B8%E5%9B%BD%E9%99%85%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"},{"day":12,"type":"300-500档酒店","name":"海南文昌丽亭酒店","addr":"文昌市文城镇城西路3号天成文锦里8#楼","lat":19.606715,"lng":110.752025,"price":"¥321/晚起","rating":"4.9分(1,566条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=128720119&checkIn=2027-01-13&checkOut=2027-01-14","note":"【1/12-1/13 住1晚 · 停车政策待与酒店确认】1,566条点评4.9超高分！就在文南老街和文昌孔庙旁，品质极佳","id":88,"amap_nav_url":"https://uri.amap.com/navigation?to=110.752025%2C19.606715%2C%E6%B5%B7%E5%8D%97%E6%96%87%E6%98%8C%E4%B8%BD%E4%BA%AD%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"},{"day":12,"type":"300-500档酒店","name":"文昌温德姆至尊豪廷大酒店","addr":"文昌市文城镇银滩路1号","lat":19.539778,"lng":110.840166,"price":"¥464/晚起","rating":"4.6分(4,623条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=6124571&checkIn=2027-01-13&checkOut=2027-01-14","note":"【1/12-1/13 住1晚 · 停车政策待与酒店确认】4,623条点评五星标准高隆湾度假酒店，带老人享受一晚很值","id":89,"amap_nav_url":"https://uri.amap.com/navigation?to=110.840166%2C19.539778%2C%E6%96%87%E6%98%8C%E6%B8%A9%E5%BE%B7%E5%A7%86%E8%87%B3%E5%B0%8A%E8%B1%AA%E5%BB%B7%E5%A4%A7%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"},{"day":12,"type":"300-500档酒店","name":"文昌南国温德姆花园酒店","addr":"文昌市高隆湾旅游度假区昌海南路2号","lat":19.524803,"lng":110.809333,"price":"¥488/晚起","rating":"4.6分(3,834条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=48322752&checkIn=2027-01-13&checkOut=2027-01-14","note":"【1/12-1/13 住1晚 · 停车政策待与酒店确认】3,834条点评，国际品牌度假酒店，近高隆湾海边","id":90,"amap_nav_url":"https://uri.amap.com/navigation?to=110.809333%2C19.524803%2C%E6%96%87%E6%98%8C%E5%8D%97%E5%9B%BD%E6%B8%A9%E5%BE%B7%E5%A7%86%E8%8A%B1%E5%9B%AD%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"},{"id":117,"day":13,"type":"景点","name":"文昌孔庙（海南第一庙）","addr":"文昌市文城镇文东里20号","lat":19.617297,"lng":110.753529,"note":"距文南老街仅250米，停一次车即可步行3-5分钟无缝连逛！全国唯一不开南大门的古孔庙，平缓清幽逛45分钟，现场/OTA购票免预约","amap_nav_url":"https://uri.amap.com/navigation?to=110.753529%2C19.617297%2C%E6%96%87%E6%98%8C%E5%AD%94%E5%BA%99&mode=car&coordinate=gaode&callnative=1"},{"day":13,"type":"景点","name":"文南老街（骑楼廊檐挡雨）","addr":"文昌市文城镇文南街","lat":19.615215,"lng":110.752752,"note":"南洋骑楼老街，与文昌孔庙仅距250米，停一次车即可步行连逛；廊檐遮阳挡雨，适合上午慢走喝老爸茶","id":91,"amap_nav_url":"https://uri.amap.com/navigation?to=110.752752%2C19.615215%2C%E6%96%87%E5%8D%97%E8%80%81%E8%A1%97%EF%BC%88%E9%AA%91%E6%A5%BC%E5%BB%8A%E6%AA%90%E6%8C%A1%E9%9B%A8%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":13,"type":"景点","name":"海口云洞图书馆/世纪公园（海口最美日落）","addr":"海口市龙华区世纪广场路1号","lat":20.0448,"lng":110.3125,"note":"约18:05看海口最美海边日落和世纪大桥亮灯，全程平地步道无台阶，非常适合老人散步","id":92,"amap_nav_url":"https://uri.amap.com/navigation?to=110.3125%2C20.0448%2C%E6%B5%B7%E5%8F%A3%E4%BA%91%E6%B4%9E%E5%9B%BE%E4%B9%A6%E9%A6%86%2F%E4%B8%96%E7%BA%AA%E5%85%AC%E5%9B%AD%EF%BC%88+%E6%B5%B7%E5%8F%A3%E6%9C%80%E7%BE%8E%E6%97%A5%E8%90%BD%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":13,"type":"备选","name":"东郊椰林","addr":"文昌市东郊镇椰林湾路33号","lat":19.530677,"lng":110.864306,"note":"晴天可选短途海边椰林游览","id":93,"amap_nav_url":"https://uri.amap.com/navigation?to=110.864306%2C19.530677%2C%E4%B8%9C%E9%83%8A%E6%A4%B0%E6%9E%97&mode=car&coordinate=gaode&callnative=1"},{"id":118,"day":13,"type":"备选","name":"文昌航天科普中心（龙楼备选）","addr":"文昌市龙楼镇航天大道东侧","lat":19.650802,"lng":110.943026,"note":"与东郊椰林同在龙楼片区，全室内空调展馆（火箭残骸与1:1空间站展品），无需预约随买随进，70岁以上凭身份证免票（以现场为准）","amap_nav_url":"https://uri.amap.com/navigation?to=110.943026%2C19.650802%2C%E6%96%87%E6%98%8C%E8%88%AA%E5%A4%A9%E7%A7%91%E6%99%AE%E4%B8%AD%E5%BF%83&mode=car&coordinate=gaode&callnative=1"},{"day":13,"type":"美食小吃","name":"文南老街老爸茶 & 正宗白切文昌鸡","addr":"文昌市文城镇文南街/文建路一带","lat":19.614,"lng":110.7535,"note":"上午逛老街喝老爸茶（旺溪中西茶店等），午饭吃正宗白切文昌鸡配鸡油饭（肉质软嫩清淡）","id":94,"amap_nav_url":"https://uri.amap.com/navigation?to=110.7535%2C19.614%2C%E6%96%87%E5%8D%97%E8%80%81%E8%A1%97%E8%80%81%E7%88%B8%E8%8C%B6+%26+%E6%AD%A3%E5%AE%97%E7%99%BD%E5%88%87%E6%96%87%E6%98%8C%E9%B8%A1&mode=car&coordinate=gaode&callnative=1"},{"day":13,"type":"超市补给","name":"【主力补给3】海口大润发（国兴店）/ 旺佳旺超市","addr":"海口市琼山区国兴大道与龙华区","lat":20.0172,"lng":110.3585,"note":"返程前最后大补给：一站买齐椰子糖、椰子粉、兴隆咖啡、白胡椒粉等海南手信，比景区便宜且正规","id":95,"amap_nav_url":"https://uri.amap.com/navigation?to=110.3585%2C20.0172%2C%E3%80%90%E4%B8%BB%E5%8A%9B%E8%A1%A5%E7%BB%993%E3%80%91%E6%B5%B7%E5%8F%A3%E5%A4%A7%E6%B6%A6%E5%8F%91%EF%BC%88%E5%9B%BD%E5%85%B4%E5%BA%97%EF%BC%89%2F+%E6%97%BA%E4%BD%B3%E6%97%BA%E8%B6%85%E5%B8%82&mode=car&coordinate=gaode&callnative=1"},{"day":13,"type":"200-300档酒店","name":"宝来威酒店(骑楼老街海南大学东门店)","addr":"海口市美兰区人民大道28号海甸大厦4楼","lat":20.054465,"lng":110.340043,"price":"¥148/晚起","rating":"4.8分(972条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=121741513&checkIn=2027-01-14&checkOut=2027-01-16","note":"【1/13-1/16 连住3晚 · 停车政策待与酒店确认】972条点评4.8高分，性价比极高，去骑楼老街车程约10分钟","id":96,"amap_nav_url":"https://uri.amap.com/navigation?to=110.340043%2C20.054465%2C%E5%AE%9D%E6%9D%A5%E5%A8%81%E9%85%92%E5%BA%97%28%E9%AA%91%E6%A5%BC%E8%80%81%E8%A1%97%E6%B5%B7%E5%8D%97%E5%A4%A7%E5%AD%A6%E4%B8%9C%E9%97%A8%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":13,"type":"200-300档酒店","name":"爱丽智慧酒店(海口友谊商业广场骑楼老街店)","addr":"海口市龙华区大同路2-1号友谊商业广场一楼","lat":20.037811,"lng":110.338129,"price":"¥150/晚起","rating":"4.6分(3,254条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=103296506&checkIn=2027-01-14&checkOut=2027-01-16","note":"【1/13-1/16 连住3晚 · 停车政策待与酒店确认】3,254条点评口碑稳，步行230米即到骑楼老街，逛街吃饭极方便","id":97,"amap_nav_url":"https://uri.amap.com/navigation?to=110.338129%2C20.037811%2C%E7%88%B1%E4%B8%BD%E6%99%BA%E6%85%A7%E9%85%92%E5%BA%97%28%E6%B5%B7%E5%8F%A3%E5%8F%8B%E8%B0%8A%E5%95%86%E4%B8%9A%E5%B9%BF%E5%9C%BA%E9%AA%91%E6%A5%BC%E8%80%81%E8%A1%97%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":13,"type":"200-300档酒店","name":"非繁城品酒店(海口骑楼老街六合大厦店)","addr":"海口市美兰区和平南路35号六合大厦","lat":20.037222,"lng":110.353056,"price":"¥137/晚起","rating":"4.6分(1,584条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=75461861&checkIn=2027-01-14&checkOut=2027-01-16","note":"【1/13-1/16 连住3晚 · 停车政策待与酒店确认】锦江旗下连锁品牌，1,584条点评，去骑楼老街近","id":98,"amap_nav_url":"https://uri.amap.com/navigation?to=110.353056%2C20.037222%2C%E9%9D%9E%E7%B9%81%E5%9F%8E%E5%93%81%E9%85%92%E5%BA%97%28%E6%B5%B7%E5%8F%A3%E9%AA%91%E6%A5%BC%E8%80%81%E8%A1%97%E5%85%AD%E5%90%88%E5%A4%A7%E5%8E%A6%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1"},{"day":13,"type":"300-500档酒店","name":"海口万国大都会骑楼老街亚朵酒店","addr":"海口市龙华区大同路24号万国大都会A座8层","lat":20.032156,"lng":110.338759,"price":"¥403/晚起","rating":"4.8分(1,999条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=120750482&checkIn=2027-01-14&checkOut=2027-01-16","note":"【1/13-1/16 连住3晚 · 停车政策待与酒店确认】1,999条点评4.8高分！亚朵床品隔音好，步行即达骑楼老街","id":99,"amap_nav_url":"https://uri.amap.com/navigation?to=110.338759%2C20.032156%2C%E6%B5%B7%E5%8F%A3%E4%B8%87%E5%9B%BD%E5%A4%A7%E9%83%BD%E4%BC%9A%E9%AA%91%E6%A5%BC%E8%80%81%E8%A1%97%E4%BA%9A%E6%9C%B5%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"},{"day":14,"type":"景点","name":"雷琼海口火山群世界地质公园","addr":"海口市秀英区石山镇风景路89号","lat":19.927625,"lng":110.221197,"note":"晴好时上午游览2-3小时（买观光车，台阶量力而行）；65岁以上老人免首道门票","id":101,"amap_nav_url":"https://uri.amap.com/navigation?to=110.221197%2C19.927625%2C%E9%9B%B7%E7%90%BC%E6%B5%B7%E5%8F%A3%E7%81%AB%E5%B1%B1%E7%BE%A4%E4%B8%96%E7%95%8C%E5%9C%B0%E8%B4%A8%E5%85%AC%E5%9B%AD&mode=car&coordinate=gaode&callnative=1"},{"id":119,"day":14,"type":"备选","name":"海口五公祠（海南第一楼·文化线）","addr":"海口市琼山区海府路169号","lat":20.006694,"lng":110.359761,"note":"距海南省博物馆仅5分钟车程！2026年7月修缮重开，园林平缓纪念苏东坡等五公；散客免预约现场购票（70岁以上免票），适合替代火山口或与省博连逛","amap_nav_url":"https://uri.amap.com/navigation?to=110.359761%2C20.006694%2C%E6%B5%B7%E5%8F%A3%E4%BA%94%E5%85%AC%E7%A5%A0&mode=car&coordinate=gaode&callnative=1"},{"day":14,"type":"景点","name":"海口骑楼老街（骑楼廊檐挡雨）","addr":"海口市龙华区中山路","lat":20.042682,"lng":110.342036,"note":"下午15:30后逛骑楼老街、买手信，向北步行3分钟即达海口钟楼，小雨也能在骑楼廊下逛","id":102,"amap_nav_url":"https://uri.amap.com/navigation?to=110.342036%2C20.042682%2C%E6%B5%B7%E5%8F%A3%E9%AA%91%E6%A5%BC%E8%80%81%E8%A1%97%EF%BC%88%E9%AA%91%E6%A5%BC%E5%BB%8A%E6%AA%90%E6%8C%A1%E9%9B%A8%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":120,"day":14,"type":"景点","name":"海口钟楼（骑楼步行顺路）","addr":"海口市龙华区长堤路（骑楼老街北侧）","lat":20.044102,"lng":110.342121,"note":"与海口骑楼老街隔街相望，逛完老街向北步行约3分钟即可打卡百年红砖报时钟楼与海口湾傍晚灯光，免费免预约，共用老街停车","amap_nav_url":"https://uri.amap.com/navigation?to=110.342121%2C20.044102%2C%E6%B5%B7%E5%8F%A3%E9%92%9F%E6%A5%BC&mode=car&coordinate=gaode&callnative=1"},{"day":14,"type":"美食小吃","name":"骑楼老街/水巷口小吃（辣汤饭/老爸茶/海南粉）","addr":"海口市龙华区水巷口/博爱南路","lat":20.0438,"lng":110.3442,"note":"海口地道小吃集中地：水巷口辣汤饭（胡椒猪杂汤配饭，暖胃）、聚福安/恒兴发老爸茶、老盐柠檬水、海南粉","id":103,"amap_nav_url":"https://uri.amap.com/navigation?to=110.3442%2C20.0438%2C%E9%AA%91%E6%A5%BC%E8%80%81%E8%A1%97%2F%E6%B0%B4%E5%B7%B7%E5%8F%A3%E5%B0%8F%E5%90%83%EF%BC%88%E8%BE%A3%E6%B1%A4%E9%A5%AD%2F%E8%80%81%E7%88%B8%E8%8C%B6%2F%E6%B5%B7%E5%8D%97%E7%B2%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":14,"type":"雨天室内","name":"海南省博物馆（雨天室内首选）","addr":"海口市琼山区国兴大道76号（博物馆官网现列地址）","lat":20.0149,"lng":110.3698,"note":"下雨天替代火山口的绝佳室内去处：免费预约、全室内恒温有电梯，展示海南历史与黎苗文化（周一闭馆，1/15周五正常开）","id":104,"amap_nav_url":"https://uri.amap.com/navigation?to=110.3698%2C20.0149%2C%E6%B5%B7%E5%8D%97%E7%9C%81%E5%8D%9A%E7%89%A9%E9%A6%86%EF%BC%88%E9%9B%A8%E5%A4%A9%E5%AE%A4%E5%86%85%E9%A6%96%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":15,"type":"还车点","name":"神州租车（海口火车站自助点）","addr":"海口市秀英区粤海大道海口火车站北侧停车场","lat":20.028343,"lng":110.16257,"note":"十五天方案计划1月16日在海口站乘火车，日期以票面为准。建议列车发车前至少90分钟抵达站北侧还车点，按订单确认专属车位、验车及钥匙交接；再步行进站、安检候车。不是海口东站，也不是秀英站。","id":105,"amap_nav_url":"https://uri.amap.com/navigation?to=110.16257%2C20.028343%2C%E7%A5%9E%E5%B7%9E%E7%A7%9F%E8%BD%A6%EF%BC%88%E6%B5%B7%E5%8F%A3%E7%81%AB%E8%BD%A6%E7%AB%99%E8%87%AA%E5%8A%A9%E7%82%B9%EF%BC%89&mode=car&coordinate=gaode&callnative=1","tel":"17898971879","source_url":"https://service.zuche.com/city/search.do?enName=haikou","source_label":"神州官网网点查询（2026-12-09）"},{"id":201,"day":15,"type":"机场","name":"广州白云机场T3（HO1869到达）","addr":"广州市白云区机场大道东888号白云机场T3国内到达","lat":23.365748,"lng":113.319912,"note":"HO1869预计17:30抵T3，以机票及航司通知为准。这里是到达航站楼，不是取车网点；按租车订单确认交车地址与接驳。","amap_nav_url":"https://uri.amap.com/navigation?to=113.319912%2C23.365748%2C%E7%99%BD%E4%BA%91%E6%9C%BA%E5%9C%BAT3%E5%9B%BD%E5%86%85%E5%88%B0%E8%BE%BE&mode=car&coordinate=gaode&callnative=1"},{"id":202,"day":15,"type":"景点","name":"广州白云站（接海南4人会合）","addr":"广州市白云区棠棠路广州白云站","lat":23.192446,"lng":113.247888,"note":"预计21:30到站，以车票日期、车次及实时正晚点为准。先停社会车辆停车场，到出站口会合；接人后回白云站附近酒店休息。","amap_nav_url":"https://uri.amap.com/navigation?to=113.247888%2C23.192446%2C%E5%B9%BF%E5%B7%9E%E7%99%BD%E4%BA%91%E7%AB%99%EF%BC%88%E6%8E%A5%E6%B5%B7%E5%8D%974%E4%BA%BA%E4%BC%9A%E5%90%88%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":250,"day":15,"type":"300-500档酒店","name":"广州白云站逸衡酒店","addr":"广州市白云区棠颂路80号白云站西广场粤胜广场D座","lat":23.193625,"lng":113.244075,"price":"待查询","rating":"待查询","note":"1/16～1/17候选，实际房数以人数为准。预订前确认房价、停车费、MPV限高、出站步行及无障碍路线。","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=129922652&checkIn=2027-01-16&checkOut=2027-01-17","amap_nav_url":"https://uri.amap.com/navigation?to=113.244075%2C23.193625%2C%E5%B9%BF%E5%B7%9E%E7%99%BD%E4%BA%91%E7%AB%99%E9%80%B8%E8%A1%A1%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"},{"id":203,"day":16,"type":"美食小吃","name":"番禺万博商圈 / 四海城（午饭会友）","addr":"广州市番禺区汉溪大道东四海城 / 万博中心","lat":23.004675,"lng":113.347708,"note":"番禺繁华商圈，老牌粤菜、滋粥楼及茶楼林立且好停车，适合安排1/17午饭与番禺老友聚餐叙旧（如最终改约晚饭可临时改住万博）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.347708%2C23.004675%2C%E7%95%AA%E7%A6%BA%E4%B8%87%E5%8D%9A%E5%95%86%E5%9C%88%E5%9B%9B%E6%B5%B7%E5%9F%8E&mode=car&coordinate=gaode&callnative=1"},{"id":251,"day":16,"type":"景点","name":"顺德陈村花卉世界（腊月年花花海）","addr":"佛山市顺德区陈村镇牡丹路28号","lat":22.973478,"lng":113.161237,"note":"番禺→顺德大良必经顺路点！园区免费开放且配免费观光车（9:30–11:30、14:30–16:30，每30分钟一班）；1月中旬正值腊月年桔与蝴蝶兰备货旺季，平地赏花拍照轻松不累。","amap_nav_url":"https://uri.amap.com/navigation?to=113.161237%2C22.973478%2C%E9%A1%BA%E5%BE%B7%E9%99%88%E6%9D%91%E8%8A%B1%E5%8D%89%E4%B8%96%E7%95%8C&mode=car&coordinate=gaode&callnative=1"},{"id":206,"day":16,"type":"景点","name":"顺德清晖园 & 华盖路步行街","addr":"佛山市顺德区大良街道清晖路23号","lat":22.835585,"lng":113.255134,"note":"岭南四大名园之首，平缓精致！每天09:00–17:30开放（16:30停入，周一不闭馆）；可1/17下午入住大良后或1/18上午09:00顺路逛1小时，出园步行即到华盖路与金榜街吃双皮奶。","amap_nav_url":"https://uri.amap.com/navigation?to=113.255134%2C22.835585%2C%E9%A1%BA%E5%BE%B7%E6%B8%85%E6%99%96%E5%9B%AD&mode=car&coordinate=gaode&callnative=1"},{"id":207,"day":16,"type":"美食小吃","name":"顺德大良美食片区（毋米粥 / 桑拿鸡鱼 / 双皮奶）","addr":"佛山市顺德区大良街道清晖路 / 华盖路 / 金榜街周边","lat":22.833697,"lng":113.257305,"note":"住进世界美食之都！晚餐从容品尝清淡鲜嫩的毋米粥火锅、桑拿无骨鱼/桑拿鸡、陈村粉，饭后步行到华盖路/金榜街吃仁信/民信双皮奶与金榜牛乳，三位老人和孩子都会爱吃。","amap_nav_url":"https://uri.amap.com/navigation?to=113.257305%2C22.833697%2C%E9%A1%BA%E5%BE%B7%E5%A4%A7%E8%89%AF%E6%B8%85%E6%99%96%E8%B7%AF%E7%BE%8E%E9%A3%9F%E7%89%87%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"},{"id":252,"day":16,"type":"200-300档酒店","name":"汉庭酒店(佛山顺德清晖园景区店)","addr":"佛山市顺德区大良街道清晖园对面（近大良钟楼地铁A口）","lat":22.8372,"lng":113.2545,"price":"¥220-310/晚参考","rating":"携程高分","note":"【1/17-1/18 住1晚 · 6人订3间房】步行2分钟即到清晖园、5分钟到华盖路与金榜街，配专属免费停车场与自助洗衣房（订前确认7座MPV车位与限高）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.2545%2C22.8372%2C%E6%B1%89%E5%BA%AD%E9%85%92%E5%BA%97%E4%BD%9B%E5%B1%B1%E9%A1%BA%E5%BE%B7%E6%B8%85%E6%99%96%E5%9B%AD%E6%99%AF%E5%8C%BA%E5%BA%97&mode=car&coordinate=gaode&callnative=1","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=123510664&checkIn=2027-01-17&checkOut=2027-01-18"},{"id":253,"day":16,"type":"200-300档酒店","name":"麗枫酒店(佛山顺德大良清晖园石湖路店)","addr":"佛山市顺德区大良街道石湖路5号","lat":22.8398,"lng":113.2595,"price":"¥230-320/晚参考","rating":"连锁高分","note":"【1/17-1/18 住1晚 · 6人订3间房】地处大良中心近清晖园，配免费公共停车场，房间宽敞舒适，7座车出入方便。","amap_nav_url":"https://uri.amap.com/navigation?to=113.2595%2C22.8398%2C%E9%BA%97%E6%9E%AB%E9%85%92%E5%BA%97%E4%BD%9B%E5%B1%B1%E9%A1%BA%E5%BE%B7%E5%A4%A7%E8%89%AF%E6%B8%85%E6%99%96%E5%9B%AD%E7%9F%B3%E6%B9%96%E8%B7%AF%E5%BA%97&mode=car&coordinate=gaode&callnative=1","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=68017679&checkIn=2027-01-17&checkOut=2027-01-18"},{"id":254,"day":16,"type":"300-500档酒店","name":"佛山清晖园景区大良钟楼地铁站亚朵酒店","addr":"佛山市顺德区大良街道清晖路156号","lat":22.8388,"lng":113.2535,"price":"¥360-480/晚参考","rating":"2024新开业 · 5500+评","note":"【1/17-1/18 住1晚 · 6人订3间房】2024年新开业口碑标杆！步行5～10分钟可达清晖园、华盖路与金榜上街，配免费停车场、免费洗衣与深夜粥，老人入住极舒心。","amap_nav_url":"https://uri.amap.com/navigation?to=113.2535%2C22.8388%2C%E4%BD%9B%E5%B1%B1%E6%B8%85%E6%99%96%E5%9B%AD%E6%99%AF%E5%8C%BA%E5%A4%A7%E8%89%AF%E9%92%9F%E6%A5%BC%E5%9C%B0%E9%93%81%E7%AB%99%E4%BA%9A%E6%9C%B5%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=119371777&checkIn=2027-01-17&checkOut=2027-01-18"},{"id":255,"day":17,"type":"景点","name":"江门新会小鸟天堂（乘船看候鸟）","addr":"江门市新会区会城街道银湖大道中22号","lat":22.459515,"lng":113.050874,"note":"巴金笔下“鸟的天堂”原型！周一正常开放（常规08:00–17:30，出发前可致电0750-6300783核实游船班次）。1月正值冬季候鸟季，乘游船绕水榕独木成林近距离看成群白鹭，对老人零步行。","amap_nav_url":"https://uri.amap.com/navigation?to=113.050874%2C22.459515%2C%E6%B1%9F%E9%97%A8%E6%96%B0%E4%BC%9A%E5%B0%8F%E9%B8%9F%E5%A4%A9%E5%A0%82&mode=car&coordinate=gaode&callnative=1"},{"id":256,"day":17,"type":"美食小吃","name":"新会陈皮村 & 古井烧鹅午饭","addr":"江门市新会区会城街道鸟都路1号 / 银湖大道东9号（紧邻小鸟天堂）","lat":22.453448,"lng":113.071306,"note":"距小鸟天堂仅约5分钟车程！午饭必吃荔枝柴烤制的正宗古井烧鹅、陈皮排骨与陈皮老鸭汤，顺手挑选正宗新会陈皮和柑普茶作伴手礼（全天免费开放）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.071306%2C22.453448%2C%E6%96%B0%E4%BC%9A%E9%99%88%E7%9A%AE%E6%9D%91&mode=car&coordinate=gaode&callnative=1"},{"id":208,"day":17,"type":"景点","name":"开平自力村碉楼群（世界文化遗产 · 主线）","addr":"江门市开平市塘口镇自力村","lat":22.373453,"lng":112.579467,"note":"广东省唯一世界文化遗产（升为主线必去！）、《让子弹飞》取景地；百年中西合璧古城堡矗立田野，周一正常开放，午后斜阳平地慢逛铭石楼等约1～1.5小时，历史震撼感远胜商业古镇。","amap_nav_url":"https://uri.amap.com/navigation?to=112.579467%2C22.373453%2C%E5%BC%80%E5%B9%B3%E8%87%AA%E5%8A%9B%E6%9D%91%E7%A2%89%E6%A5%BC%E7%BE%A4%EF%BC%88%E4%B8%96%E7%95%8C%E6%96%87%E5%8C%96%E9%81%97%E4%BA%A7%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":209,"day":17,"type":"景点","name":"赤坎华侨古镇（铛铛车 / 摇橹船 / 打铁花夜景）","addr":"江门市开平市赤坎镇堤西路18号","lat":22.324048,"lng":112.591528,"note":"600多座百年南洋骑楼沿潭江排开！可坐民国复古铛铛车、摇橹船，晚上看非遗打铁花与火壶实景剧；60岁以上老人与儿童享优待票（参考约¥75）。","amap_nav_url":"https://uri.amap.com/navigation?to=112.591528%2C22.324048%2C%E8%B5%A4%E5%9D%8E%E5%8D%8E%E4%BE%A8%E5%8F%A4%E9%95%87%EF%BC%88%E9%93%9B%E9%93%9B%E8%BD%A6%20/%20%E6%91%87%E6%A9%B9%E8%88%B9%20/%20%E6%89%93%E9%93%81%E8%8A%B1%E5%A4%9C%E6%99%AF%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":210,"day":17,"type":"200-300档酒店","name":"维也纳国际酒店(江门开平市中心店)","addr":"江门市开平市杜澄大道长乐路3号（近东汇城，距赤坎古镇约20分钟）","lat":22.3752,"lng":112.6956,"note":"【1/18-1/19 住1晚 · 6人订3间房】开平市区口碑连锁，免费停车、7座MPV好停，周边黄鳝饭与商超齐全；距赤坎古镇车程约20分钟。","amap_nav_url":"https://uri.amap.com/navigation?to=112.6956%2C22.3752%2C%E7%BB%B4%E4%B9%9F%E7%BA%B3%E5%9B%BD%E9%99%85%E9%85%92%E5%BA%97(%E6%B1%9F%E9%97%A8%E5%BC%80%E5%B9%B3%E5%B8%82%E4%B8%AD%E5%BF%83%E5%BA%97)&mode=car&coordinate=gaode&callnative=1","price":"¥240-330/晚参考","rating":"携程高分","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=114238005&checkIn=2027-01-18&checkOut=2027-01-19"},{"id":248,"day":17,"type":"200-300档酒店","name":"江门开平赤坎古镇Miye觅也·侨小馆酒店（距古镇3分钟）","addr":"江门市开平市赤坎镇得业路90号（距赤坎古镇驾车约3分钟）","lat":22.3336,"lng":112.5968,"price":"¥260-300/晚参考","rating":"4.6分(595条)","note":"【1/18-1/19 住1晚 · 6人订3间房】2025年新开业，百年旧砖骑楼庭院风，配免费停车场、自助洗衣房与自助早餐；距赤坎古镇车程仅3分钟、去自力村约10分钟。","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=131606690&checkIn=2027-01-18&checkOut=2027-01-19","amap_nav_url":"https://uri.amap.com/navigation?to=112.5968%2C22.3336%2C%E6%B1%9F%E9%97%A8%E5%BC%80%E5%B9%B3%E8%B5%A4%E5%9D%8E%E5%8F%A4%E9%95%87Miye%E8%A7%85%E4%B9%9F%C2%B7%E4%BE%A8%E5%B0%8F%E9%A6%86%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"},{"id":211,"day":17,"type":"300-500档酒店","name":"赤坎古镇美堂酒店（景区内官方 · 含巢栖亲子房）","addr":"江门市开平市赤坎镇中华东路252号（赤坎华侨古镇景区内）","lat":22.323556,"lng":112.592714,"note":"【1/18-1/19 住1晚 · 6人订3间房】住进百年骑楼改造的景区官方旗舰酒店，通常含门票且有接驳车直达大堂，看完打铁花步行回房最省力！","amap_nav_url":"https://uri.amap.com/navigation?to=112.592714%2C22.323556%2C%E8%B5%A4%E5%9D%8E%E5%8F%A4%E9%95%87%E7%BE%8E%E5%A0%82%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1","price":"¥420-650/晚参考","rating":"携程4.7","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=106998631&checkIn=2027-01-18&checkOut=2027-01-19"},{"id":212,"day":18,"type":"景点","name":"珠海太空中心新馆（中国航展永久展馆）","addr":"珠海市金湾区三灶镇机场路珠海国际航展中心","lat":22.009235,"lng":113.386642,"note":"7.6万㎡全室内恒温新馆，就在开平→珠海西部沿海高速必经入口！有1:1天宫空间站T字构型可进舱参观、中国航展航空航天重器；周二至周日开（逢周一闭馆，Day 18周二开馆）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.386642%2C22.009235%2C%E7%8F%A0%E6%B5%B7%E5%A4%AA%E7%A9%BA%E4%B8%AD%E5%BF%83%E6%96%B0%E9%A6%86%EF%BC%88%E4%B8%AD%E5%9B%BD%E8%88%AA%E5%B1%95%E6%B0%B8%E4%B9%85%E5%B1%95%E9%A6%86%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":257,"day":18,"type":"景点","name":"珠海斗门御温泉 & 大餐庙会（冬日泡汤）","addr":"珠海市斗门区斗门镇黄杨大道西珠海御温泉渡假村","lat":22.246198,"lng":113.196598,"note":"24小时天然偏硅酸真温泉（30余种汤池、石板温泉），1月微凉带长辈泡汤极解乏！每晚18:00–22:00古风大餐庙会凭券畅吃海鲜烧烤、广式糖水与民俗摊档（顺路可短逛5分钟外的斗门古街）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.196598%2C22.246198%2C%E7%8F%A0%E6%B5%B7%E5%BE%A1%E6%B8%A9%E6%B3%89%E6%B8%A1%E5%81%87%E6%9D%91&mode=car&coordinate=gaode&callnative=1"},{"id":259,"day":18,"type":"200-300档酒店","name":"麗枫酒店(珠海斗门御温泉店)","addr":"珠海市斗门区斗门镇核心段（紧邻御温泉）","lat":22.2385,"lng":113.1972,"price":"¥220-320/晚参考","rating":"携程高分","note":"【1/19-1/20 住1晚 · 6人订3间房】离御温泉很近、配免费公共停车场，楼下买东西吃饭方便；适合控制住宿预算并单独购买御温泉温泉+大餐庙会套票。","amap_nav_url":"https://uri.amap.com/navigation?to=113.1972%2C22.2385%2C%E9%BA%97%E6%9E%AB%E9%85%92%E5%BA%97%E7%8F%A0%E6%B5%B7%E6%96%97%E9%97%A8%E5%BE%A1%E6%B8%A9%E6%B3%89%E5%BA%97&mode=car&coordinate=gaode&callnative=1","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=99983876&checkIn=2027-01-19&checkOut=2027-01-20"},{"id":260,"day":18,"type":"200-300档酒店","name":"轻云酒店(珠海斗门御温泉店)","addr":"珠海市斗门区斗门镇斗门大道南15号","lat":22.232648,"lng":113.198163,"price":"¥190-280/晚参考","rating":"新店高分","note":"【1/19-1/20 住1晚 · 6人订3间房】距御温泉仅3分钟车程，门口配大面积专属免费停车场与充电车位，7座MPV好停。","amap_nav_url":"https://uri.amap.com/navigation?to=113.198163%2C22.232648%2C%E8%BD%BB%E4%BA%91%E9%85%92%E5%BA%97%E7%8F%A0%E6%B5%B7%E6%96%97%E9%97%A8%E5%BE%A1%E6%B8%A9%E6%B3%89%E5%BA%97&mode=car&coordinate=gaode&callnative=1","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=132435100&checkIn=2027-01-19&checkOut=2027-01-20"},{"id":258,"day":18,"type":"300-500档酒店","name":"珠海御温泉渡假村（景区内官方 · 温泉+庙会首选）","addr":"珠海市斗门区斗门镇黄杨大道西","lat":22.246198,"lng":113.196598,"price":"温泉套票房以实时预订为准","rating":"口碑旗舰度假村","note":"【1/19-1/20 住1晚 · 6人按套票房型预订】住进盛唐新风客栈，通常含无限次天然温泉、早餐及大餐庙会（单价高于常规市区酒店，以携程实时套餐为准；泡完汤步行回房最适合老人，停车收费以度假村公示为准）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.196598%2C22.246198%2C%E7%8F%A0%E6%B5%B7%E5%BE%A1%E6%B8%A9%E6%B3%89%E6%B8%A1%E5%81%87%E6%9D%91&mode=car&coordinate=gaode&callnative=1","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=437303&checkIn=2027-01-19&checkOut=2027-01-20"},{"id":219,"day":19,"type":"景点","name":"港珠澳大桥游 · 登蓝海豚岛（珠海公路口岸出发）","addr":"珠海市香洲区港珠澳大桥珠海公路口岸B区旅游检查厅","lat":22.207032,"lng":113.581234,"note":"上海绝没有的国之重器体验！坐专线大巴开上55公里世界最长跨海大桥、登东人工岛看大桥展厅与伶仃洋，往返约2.5小时全程坐车/电梯；须提前1天17点前在“港珠澳大桥游”公众号实名预约，刷身份证无需签注。","amap_nav_url":"https://uri.amap.com/navigation?to=113.581234%2C22.207032%2C%E6%B8%AF%E7%8F%A0%E6%BE%B3%E5%A4%A7%E6%A1%A5%E6%B8%B8%20%C2%B7%20%E7%99%BB%E8%93%9D%E6%B5%B7%E8%B1%9A%E5%B2%9B%EF%BC%88%E7%8F%A0%E6%B5%B7%E5%85%AC%E8%B7%AF%E5%8F%A3%E5%B2%B8%E5%87%BA%E5%8F%91%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":213,"day":19,"type":"景点","name":"珠海大剧院（日月贝）& 情侣路香炉湾","addr":"珠海市香洲区渔湾路129号野狸岛","lat":22.282866,"lng":113.589282,"note":"珠海城市封面地标，沿海平地木栈道散步看海风与傍晚灯光，极其适合老人饭前饭后慢走。","amap_nav_url":"https://uri.amap.com/navigation?to=113.589282%2C22.282866%2C%E7%8F%A0%E6%B5%B7%E5%A4%A7%E5%89%A7%E9%99%A2%EF%BC%88%E6%97%A5%E6%9C%88%E8%B4%9D%EF%BC%89%26%20%E6%83%85%E4%BE%A3%E8%B7%AF%E9%A6%99%E7%82%89%E6%B9%BE&mode=car&coordinate=gaode&callnative=1"},{"id":220,"day":19,"type":"备选","name":"珠海景山公园（观光索道俯瞰山海与大桥）","addr":"珠海市香洲区吉大景山路（景山公园）","lat":22.256973,"lng":113.57277,"note":"下午精力充沛可选：乘观光索道轻松上山（不爬台阶），俯瞰香炉湾、日月贝与港珠澳大桥全貌。","amap_nav_url":"https://uri.amap.com/navigation?to=113.57277%2C22.256973%2C%E7%8F%A0%E6%B5%B7%E6%99%AF%E5%B1%B1%E5%85%AC%E5%9B%AD%EF%BC%88%E8%A7%82%E5%85%89%E7%B4%A2%E9%81%93%E4%BF%AF%E7%9E%B0%E5%B1%B1%E6%B5%B7%E4%B8%8E%E5%A4%A7%E6%A1%A5%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":221,"day":19,"type":"备选","name":"会同古村（岭南古村 · 顺路可选）","addr":"珠海市香洲区唐家湾镇会同社区","lat":22.353657,"lng":113.516765,"note":"保存完好的近代岭南古村与碉楼祠堂，平地安静，体力足可与景山公园二选一。","amap_nav_url":"https://uri.amap.com/navigation?to=113.516765%2C22.353657%2C%E4%BC%9A%E5%90%8C%E5%8F%A4%E6%9D%91%EF%BC%88%E5%B2%AD%E5%8D%97%E5%8F%A4%E6%9D%91%20%C2%B7%20%E9%A1%BA%E8%B7%AF%E5%8F%AF%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":222,"day":19,"type":"备选","name":"唐家湾古镇（山房路 · 顺路可选）","addr":"珠海市香洲区唐家湾镇山房路","lat":22.359152,"lng":113.593303,"note":"百年民国岭南古街，喝茶慢逛，与会同古村二选一或跳过。","amap_nav_url":"https://uri.amap.com/navigation?to=113.593303%2C22.359152%2C%E5%94%90%E5%AE%B6%E6%B9%BE%E5%8F%A4%E9%95%87%EF%BC%88%E5%B1%B1%E6%88%BF%E8%B7%AF%20%C2%B7%20%E9%A1%BA%E8%B7%AF%E5%8F%AF%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":214,"day":19,"type":"美食小吃","name":"珠海香洲 / 湾仔海鲜晚饭片区","addr":"珠海市香洲区情侣中路/湾仔海鲜街一带","lat":22.271982,"lng":113.583038,"note":"白灼海虾、清蒸生蚝/海鱼配青菜，口味清鲜不腻，适合全家人聚餐。","amap_nav_url":"https://uri.amap.com/navigation?to=113.583038%2C22.271982%2C%E7%8F%A0%E6%B5%B7%E9%A6%99%E6%B4%B2%20/%20%E6%B9%BE%E4%BB%94%E6%B5%B7%E9%B2%9C%E6%99%9A%E9%A5%AD%E7%89%87%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"},{"id":216,"day":19,"type":"200-300档酒店","name":"海悦X酒店(拱北口岸情侣南路店 · 首推拱北过关)","addr":"珠海市香洲区拱北情侣南路片区","lat":22.219533,"lng":113.55858,"note":"【1/20-1/22 连住2晚 · 6人订3间房】首推拱北情侣南路片区！去日月贝、港珠澳大桥口岸仅10～15分钟，Day 20 拱北口岸过关坐17家免费发财车最顺，提供住客免费车位。","amap_nav_url":"https://uri.amap.com/navigation?to=113.55858%2C22.219533%2C%E6%B5%B7%E6%82%A6X%E9%85%92%E5%BA%97%28%E6%8B%B1%E5%8C%97%E5%8F%A3%E5%B2%B8%E6%83%85%E4%BE%A3%E5%8D%97%E8%B7%AF%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1","price":"¥230-320/晚参考","rating":"携程高分","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=125336197&checkIn=2027-01-20&checkOut=2027-01-22"},{"id":217,"day":19,"type":"200-300档酒店","name":"麗枫酒店(珠海拱北情侣路吉大店 · 首推片区)","addr":"珠海市香洲区九洲大道中1023号","lat":22.252498,"lng":113.573551,"note":"【1/20-1/22 连住2晚 · 6人订3间房】2023年开业，楼下配免费停车场好停7座大车；去景山索道、日月贝、港珠澳大桥口岸和拱北口岸发财车总站均在10～15分钟车程内，周边海鲜早茶密集。","amap_nav_url":"https://uri.amap.com/navigation?to=113.573551%2C22.252498%2C%E9%BA%97%E6%9E%AB%E9%85%92%E5%BA%97%28%E7%8F%A0%E6%B5%B7%E6%8B%B1%E5%8C%97%E6%83%85%E4%BE%A3%E8%B7%AF%E5%90%89%E5%A4%A7%E5%BA%97%29&mode=car&coordinate=gaode&callnative=1","price":"¥240-330/晚参考","rating":"4.6分(2,031条)","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=113076216&checkIn=2027-01-20&checkOut=2027-01-22"},{"id":215,"day":19,"type":"300-500档酒店","name":"全季珠海横琴口岸酒店（2026新开业 · 横琴一次放行）","addr":"珠海市香洲区横琴粤澳深度合作区横琴口岸片区","lat":22.139287,"lng":113.546606,"note":"【1/20-1/22 连住2晚 · 6人订3间房】2026年新开业、免费公共停车场、早餐清淡适老；若更看重横琴口岸“合作查验一次放行”及二层直达氹仔发财车，住这家最安静省心。","amap_nav_url":"https://uri.amap.com/navigation?to=113.546606%2C22.139287%2C%E5%85%A8%E5%AD%A3%E7%8F%A0%E6%B5%B7%E6%A8%AA%E7%90%B4%E5%8F%A3%E5%B2%B8%E9%85%92%E5%BA%97%EF%BC%882026%E6%96%B0%E5%BC%80%E4%B8%9A%20%C2%B7%20%E8%BF%87%E6%BE%B3%E9%97%A8%E6%9C%80%E5%BF%AB%EF%BC%89&mode=car&coordinate=gaode&callnative=1","price":"¥340-480/晚参考","rating":"2026新店","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=135761946&checkIn=2027-01-20&checkOut=2027-01-22"},{"id":218,"day":19,"type":"300-500档酒店","name":"横琴半岛假日酒店（横琴片区自驾友好）","addr":"珠海市横琴粤澳深度合作区仁山路100号","lat":22.135113,"lng":113.537134,"note":"【1/20-1/22 连住2晚 · 6人订3间房】紧邻紫檀文化中心，距横琴口岸约10分钟，配免费停车场，安静舒适。","amap_nav_url":"https://uri.amap.com/navigation?to=113.537134%2C22.135113%2C%E6%A8%AA%E7%90%B4%E5%8D%8A%E5%B2%9B%E5%81%87%E6%97%A5%E9%85%92%E5%BA%97%EF%BC%88%E6%A8%AA%E7%90%B4%E7%89%87%E5%8C%BA%E8%87%AA%E9%A9%BE%E5%8F%8B%E5%A5%BD%EF%BC%89&mode=car&coordinate=gaode&callnative=1","price":"¥330-460/晚参考","rating":"携程高分","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=9149084&checkIn=2027-01-20&checkOut=2027-01-22"},{"id":246,"day":20,"type":"景点","name":"拱北口岸 / 关闸广场新上落客区（发财车起点）","addr":"珠海市香洲区拱北友谊路2号 → 澳门关闸广场新上落客区","lat":22.2158,"lng":113.5503,"note":"【方案A首推入口】2026年5月起关闸发财车统一迁至「关闸广场新上落客区」（别找旧东侧站，十六浦已停运）。09:00过关后坐新葡京（离议事亭约480m）、星际酒店或澳门美高梅免费发财车直达半岛（10–15分/班）。7座车停珠海酒店，打2辆车前往。","amap_nav_url":"https://uri.amap.com/navigation?to=113.5503%2C22.2158%2C%E6%8B%B1%E5%8C%97%E5%8F%A3%E5%B2%B8&mode=car&coordinate=gaode&callnative=1"},{"id":224,"day":20,"type":"景点","name":"澳门议事亭前地 & 玫瑰堂","addr":"澳门半岛议事亭前地 / 新马路","lat":22.190899,"lng":113.545104,"note":"葡式黑白碎石波浪地砖与巴洛克建筑群，平缓热闹；从新葡京步行约480米（若从星际/美高梅可打2辆的士5分钟直达省老人体力）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.545104%2C22.190899%2C%E6%BE%B3%E9%97%A8%E8%AE%AE%E4%BA%8B%E4%BA%AD%E5%89%8D%E5%9C%B0&mode=car&coordinate=gaode&callnative=1"},{"id":225,"day":20,"type":"景点","name":"澳门大三巴牌坊（止步下方广场少爬坡）","addr":"澳门半岛耶稣会纪念广场大三巴牌坊","lat":22.194525,"lng":113.545972,"note":"澳门世界遗产地标；3位70+长辈从议事亭慢步至大三巴下方广场合影即可，直接跳过大炮台长台阶；中午在附近吃葡国菜或茶餐厅。","amap_nav_url":"https://uri.amap.com/navigation?to=113.545972%2C22.194525%2C%E6%BE%B3%E9%97%A8%E5%A4%A7%E4%B8%89%E5%B7%B4%E7%89%8C%E5%9D%8A&mode=car&coordinate=gaode&callnative=1"},{"id":267,"day":20,"type":"景点","name":"星际酒店 / 澳门美高梅（半岛免费跨岛发财车枢纽）","addr":"澳门半岛友谊大马路星际酒店 / 孙逸仙大马路澳门美高梅","lat":22.186709,"lng":113.553175,"note":"【13:00 跨岛关键枢纽】周四稳开 3 条免费跨岛线：① 首选星际酒店 → 澳门银河水晶大堂（09:30–22:00，10–20分/班）；② 澳门中区 → 威尼斯人西翼（11:00–19:00，12–18分/班）；③ 澳门美高梅 → 美狮美高梅（约15分/班）。避坑：勿在新葡京找离开班次（部分需进21+赌场领票，带12岁娃无法入内）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.553175%2C22.186709%2C%E6%BE%B3%E9%97%A8%E6%98%9F%E9%99%85%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"},{"id":268,"day":20,"type":"景点","name":"澳门银河（水晶大堂跨岛落客 · 钻石大堂回关闸）","addr":"澳门路氹城望德圣母湾大马路澳门银河","lat":22.144504,"lng":113.559642,"note":"【路氹核心枢纽】星际跨岛发财车停「水晶大堂」（横琴口岸线也在此上落）；出馆平路步行约610米（8分钟）即抵官也街！傍晚从「钻石大堂」坐免费发财车直回关闸（09:00–23:30，5–15分/班）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.559642%2C22.144504%2C%E6%BE%B3%E9%97%A8%E9%93%B6%E6%B2%B3%E7%BB%BC%E5%90%88%E5%BA%A6%E5%81%87%E5%9F%8E&mode=car&coordinate=gaode&callnative=1"},{"id":226,"day":20,"type":"美食小吃","name":"氹仔官也街 & 望德圣母湾自动步行系统","addr":"澳门氹仔官也街 / 望德圣母湾大马路自动步行系统","lat":22.150636,"lng":113.562042,"note":"平地美食街吃猪扒包、木糠布丁、水蟹粥！省力妙招：往返威尼斯人西翼与官也街，可走带顶棚平地的「望德圣母湾自动步行系统」（传送带大大减少三位70+长辈步数）；从银河过来平路约8分钟。","amap_nav_url":"https://uri.amap.com/navigation?to=113.562042%2C22.150636%2C%E6%BE%B3%E9%97%A8%E6%B0%B9%E4%BB%94%E5%AE%98%E4%B9%9F%E8%A1%97&mode=car&coordinate=gaode&callnative=1"},{"id":227,"day":20,"type":"景点","name":"威尼斯人（西翼）/ 伦敦人（南翼）/ 巴黎人室内连廊","addr":"澳门路氹金光大道望德圣母湾大马路威尼斯人西翼大堂","lat":22.145247,"lng":113.565532,"note":"三座地标由二楼全室内恒温商场连廊打通，看室内大运河、伦敦人与巴黎铁塔（切记：12岁孩子严禁进入或穿行一楼娱乐场，找发财车也走外围/二楼通道！）。晚间回关闸最稳上车点：威尼斯人西翼大堂（09:30–22:00，5–10分/班）或伦敦人名汇南翼大堂（8–12分/班）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.565532%2C22.145247%2C%E6%BE%B3%E9%97%A8%E5%A8%81%E5%B0%BC%E6%96%AF%E4%BA%BA%E9%85%92%E5%BA%97%E8%A5%BF%E7%BF%BC%E5%A4%A7%E5%A0%82&mode=car&coordinate=gaode&callnative=1"},{"id":269,"day":20,"type":"景点","name":"永利皇宫免费观光缆车 & 表演湖（周四16:00开）","addr":"澳门路氹体育馆大马路永利皇宫","lat":22.14513,"lng":113.576442,"note":"周日至周四 16:00–22:00 免费开放（末班21:40；16:00刚开场排队少，6座车厢一家6口正好包一节俯瞰表演湖音乐喷泉）。【重要避坑】2026实测永利皇宫17:00–21:00回关闸需消费凭证，看完请步行几分钟回伦敦人南翼、威尼斯人西翼或银河钻石大堂坐免费车回关闸！","amap_nav_url":"https://uri.amap.com/navigation?to=113.576442%2C22.14513%2C%E6%BE%B3%E9%97%A8%E6%B0%B8%E5%88%A9%E7%9A%87%E5%AE%AB&mode=car&coordinate=gaode&callnative=1"},{"id":270,"day":20,"type":"备选","name":"港珠澳大桥珠海公路口岸（方案B · 报团集合点）","addr":"珠海市香洲区港珠澳大桥珠海公路口岸3楼珠澳出境大厅","lat":22.207032,"lng":113.581234,"note":"【方案B · 报团发团入口】珠澳通道“合作查验、一次放行”走路最少！6人含3位70+老人：强烈建议订「正规无购物纯玩小团 / 6人独立包车团」（避开几十元低价购物团），提前确认：① 70+长者是否收客、免附加费及是否要半年内健康证明；② 配齐保额≥50万境外旅行意外险；③ 写明纯玩无购物。7座车可停珠海酒店打2辆车来，或停口岸P2/P3地下车库。","amap_nav_url":"https://uri.amap.com/navigation?to=113.581234%2C22.207032%2C%E6%B8%AF%E7%8F%A0%E6%BE%B3%E5%A4%A7%E6%A1%A5%E7%8F%A0%E6%B5%B7%E5%85%AC%E8%B7%AF%E5%8F%A3%E5%B2%B8&mode=car&coordinate=gaode&callnative=1"},{"id":223,"day":20,"type":"备选","name":"横琴口岸二层发财车枢纽（住横琴备选入口）","addr":"珠海市横琴粤澳深度合作区横琴口岸二层交通枢纽","lat":22.13763,"lng":113.548065,"note":"若住横琴酒店选此入口：合作查验一次放行，二层乘银河（水晶大堂）/威尼斯人/伦敦人免费发财车10分钟到路氹，再从银河换星际车去半岛。注意回横琴尾班较早：威尼斯人/伦敦人/巴黎人约20:15–20:25收班，银河21:45收班（17:00后30分/班），务必19:30前候车。","amap_nav_url":"https://uri.amap.com/navigation?to=113.548065%2C22.13763%2C%E6%A8%AA%E7%90%B4%E5%8F%A3%E5%B2%B8&mode=car&coordinate=gaode&callnative=1"},{"id":261,"day":21,"type":"景点","name":"中山孙中山故居纪念馆（翠亨村 · 推荐方案A）","addr":"中山市南朗街道翠亨村翠亨大道93号","lat":22.442331,"lng":113.528207,"note":"【方案A · 粤味人文首推】距珠海拱北仅35分钟！国家5A景区免费免预约（每天09:00–17:30，17:00停入），全平地看故居、翠亨民居与纪念馆，上海无同质化，逛约1.5小时。","amap_nav_url":"https://uri.amap.com/navigation?to=113.528207%2C22.442331%2C%E5%AD%99%E4%B8%AD%E5%B1%B1%E6%95%85%E5%B1%85%E7%BA%AA%E5%BF%B5%E9%A6%86&mode=car&coordinate=gaode&callnative=1"},{"id":262,"day":21,"type":"美食小吃","name":"中山石岐乳鸽 & 脆肉鲩午饭（方案A顺路）","addr":"中山市石岐街道康华路 / 石岐佬片区","lat":22.537282,"lng":113.389098,"note":"逛完翠亨村顺路进石岐吃正宗皮脆爆汁的红烧石岐乳鸽、鲜嫩脆肉鲩和菠萝包，老人孩子都会赞不绝口；饭后经广澳高速约1小时直抵广州珠江新城酒店。","amap_nav_url":"https://uri.amap.com/navigation?to=113.389098%2C22.537282%2C%E4%B8%AD%E5%B1%B1%E7%9F%B3%E5%B2%90%E4%BD%AC%E4%B8%AD%E5%B1%B1%E8%8F%9C%E9%A6%86&mode=car&coordinate=gaode&callnative=1"},{"id":263,"day":21,"type":"备选","name":"番禺宝墨园 & 沙湾古镇（备选B · 岭南园林水乡）","addr":"广州市番禺区沙湾镇紫坭村大川岗","lat":22.894317,"lng":113.294114,"note":"【备选B · 岭南水乡园林】距珠海约1.5小时！08:30–17:00开放，65岁以上免票（成人约¥54），赏巨幅砖雕、锦鲤池与赵泰来藏品馆；出园10分钟可去沙湾古镇吃正宗姜埋奶。","amap_nav_url":"https://uri.amap.com/navigation?to=113.294114%2C22.894317%2C%E5%B9%BF%E5%B7%9E%E7%95%AA%E7%A6%BA%E5%AE%9D%E5%A2%A8%E5%9B%AD&mode=car&coordinate=gaode&callnative=1"},{"id":264,"day":21,"type":"备选","name":"广州长隆野生动物世界自驾区（备选C · 亲子零步行）","addr":"广州市番禺区汉溪大道东299号（北门自驾入口）","lat":23.002637,"lng":113.314688,"note":"【备选C · 亲子惊喜】09:30–18:00开放，7座MPV直接开进自驾区近距离看长颈鹿、斑马、熊，并可乘免费小火车的步行区看考拉与大熊猫，老人省脚！自驾车票需另购，2027年1月4日起按年龄购票，提前官微预约。","amap_nav_url":"https://uri.amap.com/navigation?to=113.314688%2C23.002637%2C%E5%B9%BF%E5%B7%9E%E9%95%BF%E9%9A%86%E9%87%8E%E7%94%9F%E5%8A%A8%E7%89%A9%E4%B8%96%E7%95%8C%E5%8C%97%E9%97%A8%E8%87%AA%E9%A9%BE%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"},{"id":228,"day":21,"type":"备选","name":"广东科学中心（备选D · 雨天/科技控全室内）","addr":"广州市番禺区大学城科普路168号","lat":23.03941,"lng":113.362283,"note":"【备选D · 雨天/科技馆】位于番禺大学城，世界最大科技馆全室内互动；不支持现场购票，若选此方案须提前在「广东科学中心」小程序实名预约（含65+与幼童0元票），周五09:30–16:30开放。","amap_nav_url":"https://uri.amap.com/navigation?to=113.362283%2C23.03941%2C%E5%B9%BF%E4%B8%9C%E7%A7%91%E5%AD%A6%E4%B8%AD%E5%BF%83%EF%BC%88%E5%A4%A7%E5%AD%A6%E5%9F%8E%20%C2%B7%20%E8%8B%A5%E5%A8%83%E6%83%B3%E7%8E%A9%E5%8F%AF%E5%88%86%E5%A4%B4%E6%9B%BF%E6%8D%A2%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":229,"day":21,"type":"备选","name":"南越王博物院 · 王墓展区（备选E · 下午/分头可选）","addr":"广州市越秀区解放北路867号","lat":23.138018,"lng":113.260952,"note":"【备选E · 广州市区】2000年前西汉南越王地下真石室墓原址与丝缕玉衣！65岁以上及18岁以下免票但须在「南越王博物院」公众号实名预约（进墓室下层提前1天另约）。入住珠江新城后按精力打车前往。","amap_nav_url":"https://uri.amap.com/navigation?to=113.260952%2C23.138018%2C%E5%8D%97%E8%B6%8A%E7%8E%8B%E5%8D%9A%E7%89%A9%E9%99%A2%20%C2%B7%20%E7%8E%8B%E5%A2%93%E5%B1%95%E5%8C%BA%EF%BC%882000%E5%B9%B4%E5%89%8D%E8%A5%BF%E6%B1%89%E7%9C%9F%E7%8E%8B%E5%A2%93%E5%8E%9F%E5%9D%80%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":230,"day":21,"type":"景点","name":"花城广场 & 海心沙亚运公园（广州CBD繁华核心）","addr":"广州市天河区珠江新城花城广场","lat":23.119926,"lng":113.324396,"note":"广州最繁华中轴线，全程宽阔平地无台阶，傍晚饭后散步与广州塔隔江合影。","amap_nav_url":"https://uri.amap.com/navigation?to=113.324396%2C23.119926%2C%E8%8A%B1%E5%9F%8E%E5%B9%BF%E5%9C%BA%20%26%20%E6%B5%B7%E5%BF%83%E6%B2%99%E4%BA%9A%E8%BF%90%E5%85%AC%E5%9B%AD%EF%BC%88%E5%B9%BF%E5%B7%9ECBD%E7%B9%81%E5%8D%8E%E6%A0%B8%E5%BF%83%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":231,"day":21,"type":"景点","name":"广州塔 & 珠江夜游游船","addr":"广州市海珠区阅江西路222号（或天字/海心沙码头登船）","lat":23.106404,"lng":113.324558,"note":"强烈推荐乘珠江夜游游船：老人不用走路，吹着江风360°看广州塔小蛮腰、猎德大桥与两岸繁华灯光秀！","amap_nav_url":"https://uri.amap.com/navigation?to=113.324558%2C23.106404%2C%E5%B9%BF%E5%B7%9E%E5%A1%94%20%26%20%E7%8F%A0%E6%B1%9F%E5%A4%9C%E6%B8%B8%E6%B8%B8%E8%88%B9&mode=car&coordinate=gaode&callnative=1"},{"id":232,"day":21,"type":"300-500档酒店","name":"南国酒店(广州珠江新城店 · 首选专属免费停车)","addr":"广州市天河区珠江新城平月路161号（近猎德/潭村）","lat":23.118418,"lng":113.337438,"note":"【1/22-1/25 连住3晚 · 6人订3间房】珠江新城闹中取静，步行7～8分钟到珠江边看广州塔全景，配专属免费停车场（7座车友好）与自助洗衣房！","amap_nav_url":"https://uri.amap.com/navigation?to=113.337438%2C23.118418%2C%E5%8D%97%E5%9B%BD%E9%85%92%E5%BA%97%28%E5%B9%BF%E5%B7%9E%E7%8F%A0%E6%B1%9F%E6%96%B0%E5%9F%8E%E5%BA%97%20%C2%B7%20%E5%B0%91%E6%9C%89%E5%85%8D%E8%B4%B9%E5%81%9C%E8%BD%A6%29&mode=car&coordinate=gaode&callnative=1","price":"¥360-500/晚参考","rating":"免费停车","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=485010&checkIn=2027-01-22&checkOut=2027-01-25"},{"id":247,"day":21,"type":"200-300档酒店","name":"汉庭酒店(广州塔客村地铁站店 · 2026新店免费停车)","addr":"广州市海珠区新市头路112号（距客村地铁站步行410米）","lat":23.0983,"lng":113.3217,"price":"¥240-300/晚参考","rating":"4.6分(263条)","note":"【1/22-1/25 连住3晚 · 6人订3间房】2026年新开业！配免费停车场与洗衣房，距客村地铁3/8号线步行6分钟；离广州塔/海珠有轨电车/珠江夜游超近，从番禺广东科学中心过来也比珠江新城近一半（订前核实7座车限高）。","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=133768228&checkIn=2027-01-22&checkOut=2027-01-25","amap_nav_url":"https://uri.amap.com/navigation?to=113.3217%2C23.0983%2C%E6%B1%89%E5%BA%AD%E9%85%92%E5%BA%97(%E5%B9%BF%E5%B7%9E%E5%A1%94%E5%AE%A2%E6%9D%91%E5%9C%B0%E9%93%81%E7%AB%99%E5%BA%97)&mode=car&coordinate=gaode&callnative=1"},{"id":233,"day":21,"type":"200-300档酒店","name":"YUEBY·阅白设计师酒店(珠江新城五羊邨地铁站店)","addr":"广州市越秀区寺右新马路73号保信大厦四楼（距五羊邨站170米）","lat":23.1194,"lng":113.3145,"note":"【1/22-1/25 连住3晚 · 6人订3间房】2026新开业舒适型，步行3分钟到五羊邨地铁口，配免费停车场（订房前电话核实7座MPV车位与限高）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.3145%2C23.1194%2CYUEBY%C2%B7%E9%98%85%E7%99%BD%E8%AE%BE%E8%AE%A1%E5%B8%88%E9%85%92%E5%BA%97(%E5%B9%BF%E5%B7%9E%E7%8F%A0%E6%B1%9F%E6%96%B0%E5%9F%8E%E4%BA%94%E7%BE%8A%E9%82%A8%E5%9C%B0%E9%93%81%E7%AB%99%E5%BA%97)&mode=car&coordinate=gaode&callnative=1","price":"¥260-350/晚参考","rating":"2026新开业","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=135701880&checkIn=2027-01-22&checkOut=2027-01-25"},{"id":234,"day":21,"type":"300-500档酒店","name":"广州珠江新城五羊邨地铁站亚朵酒店","addr":"广州市越秀区寺右新马路168号（距五羊邨地铁站130米）","lat":23.1197,"lng":113.3168,"note":"【1/22-1/25 连住3晚 · 6人订3间房】配专属免费停车场与自助洗衣房，步行2分钟到五羊邨地铁口、打车去老西关与珠江夜游码头均很近（自驾到店前可电联前台指路入口）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.3168%2C23.1197%2C%E5%B9%BF%E5%B7%9E%E7%8F%A0%E6%B1%9F%E6%96%B0%E5%9F%8E%E4%BA%94%E7%BE%8A%E9%82%A8%E5%9C%B0%E9%93%81%E7%AB%99%E4%BA%9A%E6%9C%B5%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1","price":"¥420-580/晚参考","rating":"携程4.7","ctrip_url":"https://hotels.ctrip.com/hotels/detail/?hotelId=83644065&checkIn=2027-01-22&checkOut=2027-01-25"},{"id":235,"day":22,"type":"美食小吃","name":"荔湾西关老字号早茶片区（点都德 / 陶陶居 / 泮溪）","addr":"广州市荔湾区龙津西路/第十甫路一带","lat":23.121319,"lng":113.246324,"note":"体验广州地道“一盅两件”早茶：虾饺、红米肠、艇仔粥、叉烧包，建议9点前到避开周六长队。","amap_nav_url":"https://uri.amap.com/navigation?to=113.246324%2C23.121319%2C%E8%8D%94%E6%B9%BE%E8%A5%BF%E5%85%B3%E8%80%81%E5%AD%97%E5%8F%B7%E6%97%A9%E8%8C%B6%E7%89%87%E5%8C%BA%EF%BC%88%E7%82%B9%E9%83%BD%E5%BE%B7%20/%20%E9%99%B6%E9%99%B6%E5%B1%85%20/%20%E6%B3%AE%E6%BA%AA%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":236,"day":22,"type":"景点","name":"陈家祠（广东民间工艺博物馆 · 岭南建筑绝唱）","addr":"广州市荔湾区中山七路恩龙里34号","lat":23.127149,"lng":113.245458,"note":"百余年三雕二塑岭南建筑巅峰，全程平地好走；需在“广东民间工艺博物馆”公众号提前预约（65+免费，逢周二闭馆，Day 22周六开馆）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.245458%2C23.127149%2C%E9%99%88%E5%AE%B6%E7%A5%A0%EF%BC%88%E5%B9%BF%E4%B8%9C%E6%B0%91%E9%97%B4%E5%B7%A5%E8%89%BA%E5%8D%9A%E7%89%A9%E9%A6%86%20%C2%B7%20%E5%B2%AD%E5%8D%97%E5%BB%BA%E7%AD%91%E7%BB%9D%E5%94%B1%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":237,"day":22,"type":"景点","name":"永庆坊 & 粤剧艺术博物馆（老西关骑楼）","addr":"广州市荔湾区恩宁路99号","lat":23.114823,"lng":113.238228,"note":"修旧如旧的西关骑楼与李小龙祖居，粤剧艺术博物馆园林平缓还可听免费粤曲表演；与沙面岛二选一，不暴走。","amap_nav_url":"https://uri.amap.com/navigation?to=113.238228%2C23.114823%2C%E6%B0%B8%E5%BA%86%E5%9D%8A%20%26%20%E7%B2%A4%E5%89%A7%E8%89%BA%E6%9C%AF%E5%8D%9A%E7%89%A9%E9%A6%86%EF%BC%88%E8%80%81%E8%A5%BF%E5%85%B3%E9%AA%91%E6%A5%BC%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":238,"day":22,"type":"备选","name":"沙面岛（江边欧式建筑平地散步）","addr":"广州市荔湾区沙面大街","lat":23.106953,"lng":113.24255,"note":"百年欧陆风情江心小岛，古树荫浓全平地，与永庆坊二选一轻松慢逛。","amap_nav_url":"https://uri.amap.com/navigation?to=113.24255%2C23.106953%2C%E6%B2%99%E9%9D%A2%E5%B2%9B%EF%BC%88%E6%B1%9F%E8%BE%B9%E6%AC%A7%E5%BC%8F%E5%BB%BA%E7%AD%91%E5%B9%B3%E5%9C%B0%E6%95%A3%E6%AD%A5%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":239,"day":22,"type":"雨天室内","name":"白鹅潭大湾区艺术中心 · 广东非物质文化遗产馆","addr":"广州市荔湾区白鹅潭南路（三江交汇新地标）","lat":23.100736,"lng":113.240536,"note":"2024年新开顶流文化地标，全室内恒温、江景震撼！广东非遗馆展示醒狮、英歌舞、龙舟、广绣、广彩，免费须提前7天在“白鹅潭大湾区艺术中心预约”小程序预约（周一闭馆，Day 22周六开馆）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.240536%2C23.100736%2C%E7%99%BD%E9%B9%85%E6%BD%AD%E5%A4%A7%E6%B9%BE%E5%8C%BA%E8%89%BA%E6%9C%AF%E4%B8%AD%E5%BF%83%20%C2%B7%20%E5%B9%BF%E4%B8%9C%E9%9D%9E%E7%89%A9%E8%B4%A8%E6%96%87%E5%8C%96%E9%81%97%E4%BA%A7%E9%A6%86&mode=car&coordinate=gaode&callnative=1"},{"id":265,"day":22,"type":"备选","name":"芳村岭南花卉市场 / 花卉博览园（腊月花市年味）","addr":"广州市荔湾区芳村大道珠江桥段28号（日间盆栽年桔也可去花博大道101号广州花卉博览园）","lat":23.108921,"lng":113.216198,"note":"距白鹅潭非遗馆打车仅10～15分钟！1/23为农历腊月十六，满街年桔、蝴蝶兰与鲜切花（岭南花卉市场下午17:00后切花最热闹；广州花卉博览园09:00–18:00适合白天逛年桔盆栽），带长辈提前感受广府花街氛围。","amap_nav_url":"https://uri.amap.com/navigation?to=113.216198%2C23.108921%2C%E5%B9%BF%E5%B7%9E%E5%B2%AD%E5%8D%97%E8%8A%B1%E5%8D%89%E5%B8%82%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"},{"id":240,"day":23,"type":"景点","name":"佛山祖庙（高桩醒狮 + 黄飞鸿武术表演）","addr":"佛山市禅城区祖庙路21号","lat":23.029093,"lng":113.113579,"note":"必看原汁原味高桩醒狮与武术表演（常规每天10:00、14:15、15:30三场，雨天暂停），成人约¥20，65岁以上老人凭身份证免票！1月临近春节年味拉满。","amap_nav_url":"https://uri.amap.com/navigation?to=113.113579%2C23.029093%2C%E4%BD%9B%E5%B1%B1%E7%A5%96%E5%BA%99%EF%BC%88%E9%AB%98%E6%A1%A9%E9%86%92%E7%8B%AE%20%2B%20%E9%BB%84%E9%A3%9E%E9%B8%BF%E6%AD%A6%E6%9C%AF%E8%A1%A8%E6%BC%94%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":241,"day":23,"type":"美食小吃","name":"佛山岭南天地（百年镬耳屋古街与午饭）","addr":"佛山市禅城区祖庙大街2号（紧邻祖庙）","lat":23.029947,"lng":113.116384,"note":"出祖庙步行即达，保留百年清代民居与镬耳屋，有民信老铺、太艮堡毋米粥与广府酒家，吃午饭非常舒服。","amap_nav_url":"https://uri.amap.com/navigation?to=113.116384%2C23.029947%2C%E4%BD%9B%E5%B1%B1%E5%B2%AD%E5%8D%97%E5%A4%A9%E5%9C%B0%EF%BC%88%E7%99%BE%E5%B9%B4%E9%95%AC%E8%80%B3%E5%B1%8B%E5%8F%A4%E8%A1%97%E4%B8%8E%E5%8D%88%E9%A5%AD%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":242,"day":23,"type":"备选","name":"佛山南风古灶（500年不断火柴烧龙窑 · 亲子可选）","addr":"佛山市禅城区高庙路6号（距祖庙10分钟）","lat":23.005169,"lng":113.077287,"note":"上海看不到的明代500年柴烧龙窑，孩子和老人可体验石湾陶艺拉坯，体力充沛顺路逛1小时。","amap_nav_url":"https://uri.amap.com/navigation?to=113.077287%2C23.005169%2C%E4%BD%9B%E5%B1%B1%E5%8D%97%E9%A3%8E%E5%8F%A4%E7%81%B6%EF%BC%88500%E5%B9%B4%E4%B8%8D%E6%96%AD%E7%81%AB%E6%9F%B4%E7%83%A7%E9%BE%99%E7%AA%91%20%C2%B7%20%E4%BA%B2%E5%AD%90%E5%8F%AF%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":266,"day":23,"type":"超市补给","name":"广州一德路海味干货年货街（腊月办广式手信）","addr":"广州市越秀区一德路（地铁6号线一德路站B口）","lat":23.112802,"lng":113.257433,"note":"农历腊月十七年味最足的老广年货街！临街零售店09:00–18:00周末照常营业，买花胶、瑶柱、煲汤料、广式腊味、利是封与鸡仔饼/老字号点心手信。建议把7座车停回酒店后打两辆车前往。","amap_nav_url":"https://uri.amap.com/navigation?to=113.257433%2C23.112802%2C%E5%B9%BF%E5%B7%9E%E4%B8%80%E5%BE%B7%E8%B7%AF%E6%B5%B7%E5%91%B3%E5%B9%B2%E8%B4%A7%E5%B8%82%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"},{"id":243,"day":23,"type":"备选","name":"海珠最美江边有轨电车（傍晚自愿备选 · 不赶场）","addr":"广州市海珠区阅江西路广州塔有轨电车站","lat":23.104592,"lng":113.326414,"note":"精简后改为自愿可选：体力充沛时傍晚可花¥2从广州塔站坐江边观光电车看珠江晚霞，累了直接跳过回酒店整理手信。","amap_nav_url":"https://uri.amap.com/navigation?to=113.326414%2C23.104592%2C%E6%B5%B7%E7%8F%A0%E6%9C%80%E7%BE%8E%E6%B1%9F%E8%BE%B9%E6%9C%89%E8%BD%A8%E7%94%B5%E8%BD%A6%EF%BC%88%E5%B9%BF%E5%B7%9E%E5%A1%94%E7%AB%99%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":245,"day":24,"type":"还车点","name":"广州白云国际机场（7座MPV同店还车 · 6人飞上海）","addr":"机场附近实际还车网点以租车订单为准","lat":23.385447,"lng":113.308398,"note":"按订单核对还车网点、接驳、费用及返程航站楼；1/25为春运期间工作日，请为道路交通、还车、托运和安检预留充足时间（若非粤A牌注意避开工作日早高峰限行）。","amap_nav_url":"https://uri.amap.com/search?keyword=%E7%99%BD%E4%BA%91%E6%9C%BA%E5%9C%BA%E7%A7%9F%E8%BD%A6&city=%E5%B9%BF%E5%B7%9E&callnative=1"}];
const DAILY_GUIDES = [{"day":1,"date":"1月2日 周六","city":"崖州","hotelDay":1,"route":"凤凰机场 → 崖州古城 → 大小洞天 → 崖州湾","drive":"机场→崖州约 45 分钟 (40km)","focus":"大小洞天看海与日落（落地取车 + 首次主力补给）","skip":"崖州古城（30分钟顺路，落地晚可直接跳过）","morning":"上午抵达凤凰机场，前往【神州租车凤凰机场T1/T3服务点】：三亚市天涯区凤凰机场贵宾楼对面（门店17898991645，按订单确认接驳 / 步行指引）。绕车拍视频后，到【崖州招商花园里商超】补齐饮水、牛奶、面包、水果和纸巾。","afternoon":"在崖城老街吃午饭（崖州港门粉），顺路1公里逛【崖州古城（文明门/崖城学宫）】（免费免预约，约30-45分钟），随后入住午休；15:00后入园【大小洞天】（乘观光车，游玩约2.5小时，避开烈日）。","sunset":"18:10 崖州湾 / 大小洞天日落","meals":"午：崖城港门粉/家常菜 ｜ 晚：招商花园里或酒店周边简餐。","stay":"崖州/南山附近（1/2～1/3，住 1 晚）","bring":"首日落地补齐车上饮水与水果。","rain":"不进大小洞天，直接酒店午休 + 逛【招商花园里】室内商场吃晚饭。","spots":[{"day":1,"type":"机场","name":"三亚凤凰国际机场","addr":"三亚市天涯区凤凰路","lat":18.303648,"lng":109.41682,"note":"1月2日上午抵达；取车请使用单独的神州租车服务点地址，机场航站楼不是取车车位。","id":1,"amap_nav_url":"https://uri.amap.com/navigation?to=109.41682%2C18.303648%2C%E4%B8%89%E4%BA%9A%E5%87%A4%E5%87%B0%E5%9B%BD%E9%99%85%E6%9C%BA%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"},{"id":106,"day":1,"type":"取车点","name":"神州租车（三亚凤凰机场T1/T3服务点）","addr":"三亚市天涯区凤凰机场贵宾楼对面","lat":18.307937,"lng":109.42662,"note":"1月2日上午取车。神州官网T1、T3服务点当前列出同一地址和坐标，均标注24H；按订单核对所订服务点、到达航站楼及步行或接驳指引，不直接套用旧攻略的海航快捷酒店地址。","tel":"17898991645","source_url":"https://service.zuche.com/city/search.do?enName=sanya","source_label":"神州官网网点查询（2026-12-09）","amap_nav_url":"https://uri.amap.com/navigation?to=109.42662%2C18.307937%2C%E7%A5%9E%E5%B7%9E%E7%A7%9F%E8%BD%A6%EF%BC%88%E4%B8%89%E4%BA%9A%E5%87%A4%E5%87%B0%E6%9C%BA%E5%9C%BAT1%2FT3%E6%9C%8D%E5%8A%A1%E7%82%B9%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":107,"day":1,"type":"景点","name":"崖州古城（文明门/崖城学宫）","addr":"三亚市崖州区崖城村崖保路(G225)","lat":18.370693,"lng":109.166017,"note":"距吃港门粉的崖城老街仅约1公里顺路零绕路；中国最南端古城与孔庙（崖城学宫，国保单位），免费免预约（周一常闭馆，Day 1周六开放），平缓逛30-45分钟","amap_nav_url":"https://uri.amap.com/navigation?to=109.166017%2C18.370693%2C%E5%B4%96%E5%B7%9E%E5%8F%A4%E5%9F%8E%EF%BC%88%E6%96%87%E6%98%8E%E9%97%A8/%E5%B4%96%E5%9F%8E%E5%AD%A6%E5%AE%AB%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":1,"type":"景点","name":"大小洞天旅游区（傍晚看日落）","addr":"三亚市崖州区崖城","lat":18.305968,"lng":109.155969,"note":"15:00入园乘观光车避开烈日，18:10左右可在海边或崖州湾看日落","id":2,"amap_nav_url":"https://uri.amap.com/navigation?to=109.155969%2C18.305968%2C%E5%A4%A7%E5%B0%8F%E6%B4%9E%E5%A4%A9%E6%97%85%E6%B8%B8%E5%8C%BA%EF%BC%88%E5%82%8D%E6%99%9A%E7%9C%8B%E6%97%A5%E8%90%BD%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"foods":[{"day":1,"type":"美食小吃","name":"崖城老街小吃（港门粉/虾饼/清补凉）","addr":"三亚市崖州区崖城水南大道/老街一带","lat":18.376642,"lng":109.157625,"note":"午饭或晚饭推荐：崖州港门粉（海鲜清汤米粉，鲜甜不辣，很适合老人）、虾饼、清补凉","id":3,"amap_nav_url":"https://uri.amap.com/navigation?to=109.157625%2C18.376642%2C%E5%B4%96%E5%9F%8E%E8%80%81%E8%A1%97%E5%B0%8F%E5%90%83%EF%BC%88%E6%B8%AF%E9%97%A8%E7%B2%89%2F%E8%99%BE%E9%A5%BC%2F%E6%B8%85%E8%A1%A5%E5%87%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"supplies":[{"day":1,"type":"超市补给","name":"【主力补给1】崖州招商花园里商超","addr":"三亚市崖州区创意路招商花园里","lat":18.3348,"lng":109.1652,"note":"地下车库极大好停车！建议落地第一站买整箱矿泉水(24瓶)、常温纯牛奶、面包、水果和纸巾放后备箱","id":4,"amap_nav_url":"https://uri.amap.com/navigation?to=109.1652%2C18.3348%2C%E3%80%90%E4%B8%BB%E5%8A%9B%E8%A1%A5%E7%BB%991%E3%80%91%E5%B4%96%E5%B7%9E%E6%8B%9B%E5%95%86%E8%8A%B1%E5%9B%AD%E9%87%8C%E5%95%86%E8%B6%85&mode=car&coordinate=gaode&callnative=1"}],"rainSpots":[{"day":1,"type":"雨天室内","name":"崖州招商花园里（雨天室内备选）","addr":"三亚市崖州区创意路与科技城片区","lat":18.3345,"lng":109.1647,"note":"下雨天不进大小洞天时的室内备选：吃午晚饭、逛超市、带老人避雨歇脚","id":5,"amap_nav_url":"https://uri.amap.com/navigation?to=109.1647%2C18.3345%2C%E5%B4%96%E5%B7%9E%E6%8B%9B%E5%95%86%E8%8A%B1%E5%9B%AD%E9%87%8C%EF%BC%88%E9%9B%A8%E5%A4%A9%E5%AE%A4%E5%86%85%E5%A4%87%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"parking":[{"id":"yazhou-ancient","point_ids":[107],"days":[1],"day":"Day 1","spot":"崖州古城（文明门 / 崖城学宫，顺路）","park":"崖州古城文明门周边停车场（选点确认）","city":"三亚","addr":"三亚市崖州区崖城村崖保路（G225）文明门南侧周边","fee":"现行收费待确认，以现场公示为准","status":"古城位置已查；车行入口待选点确认","tip":"距吃港门粉的崖城老街仅约1公里；车停文明门外正规停车位后步行进古城，勿驶入古城窄巷。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B038300GWH"}],"checked":"2026-12-12","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E5%B4%96%E5%B7%9E%E5%8F%A4%E5%9F%8E%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"停车场地图点位可查","id":"dongtian","point_ids":[2],"days":[1],"spot":"大小洞天 / 崖州湾日落（园内）","park":"南山大小洞天旅游区停车场","city":"三亚","addr":"三亚市崖州区崖城镇南山大小洞天旅游区北侧","lat":18.30527,"lng":109.156317,"tip":"优先在大小洞天园内海边看日落，不必再开车找崖州湾野停车位；若另去海滩，先向所住酒店确认停车入口。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B0FFL20M9A"}],"checked":"2026-12-09","day":"Day 1","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=109.156317%2C18.30527%2C%E5%8D%97%E5%B1%B1%E5%A4%A7%E5%B0%8F%E6%B4%9E%E5%A4%A9%E6%97%85%E6%B8%B8%E5%8C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"需在高德选点核对车行入口","id":"garden","point_ids":[4,5],"days":[1],"spot":"崖州招商花园里（雨天 / 补给）","park":"崖州招商花园里地下停车场","city":"三亚","addr":"三亚市崖州区创意路9号招商花园里商业区","tip":"按现场车库入口标识进入；酒店住客的停车权益不能直接当作商场访客免费政策。","sources":[{"label":"同址馨乐庭酒店资料","url":"https://hotels.ctrip.com/hotels/detail/?hotelId=120745448&checkIn=2027-01-02&checkOut=2027-01-03"}],"checked":"2026-12-09","day":"Day 1","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E5%B4%96%E5%B7%9E%E6%8B%9B%E5%95%86%E8%8A%B1%E5%9B%AD%E9%87%8C%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"}]},{"day":2,"date":"1月3日 周日","city":"南山 · 三亚湾","hotelDay":2,"route":"崖州 → 南山文化旅游区 → 三亚湾","drive":"崖州→南山 15 分 → 三亚湾 40 分","focus":"南山文化旅游区（海上观音 + 缘起楼素斋）与椰梦长廊日落","skip":"无（全天专心逛这一处核心大景区）","morning":"8:30 左右入园【南山文化旅游区】（务必买观光车票，65岁以上免首道门票）。重点游览海上观音广场、三十三观音堂与南山寺，不追求每站都下。","afternoon":"中午直接在景区内【缘起楼】吃素斋自助或素面，清淡省心；15:30 左右出园，开车前往三亚湾办理入住。","sunset":"18:10 椰梦长廊海边日落","meals":"午：南山缘起楼素斋 ｜ 晚：三亚湾/第一市场周边（抱罗粉、椰子鸡、清补凉）。","stay":"三亚湾中西段（1/3～1/5，连住 2 晚）","bring":"随身带保温杯热水、小面包/坚果防低血糖；如需轮椅可在游客中心免费借。","rain":"南山遇小雨先逛海上观音圆通宝殿（室内）+ 素斋；中大雨提前去三亚湾入住。","spots":[{"day":2,"type":"景点","name":"南山文化旅游区","addr":"三亚市崖州区南山村","lat":18.298438,"lng":109.210668,"note":"8:30入园，务必买观光车票；65岁以上免首道门票；15:30出园直接开赴三亚湾看日落","id":13,"amap_nav_url":"https://uri.amap.com/navigation?to=109.210668%2C18.298438%2C%E5%8D%97%E5%B1%B1%E6%96%87%E5%8C%96%E6%97%85%E6%B8%B8%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"},{"day":2,"type":"景点","name":"椰梦长廊（经典海边日落）","addr":"三亚市天涯区三亚湾路","lat":18.26767,"lng":109.485379,"note":"17:40-18:20看海南最经典日落，步道平缓有长椅，老人散步极舒服","id":14,"amap_nav_url":"https://uri.amap.com/navigation?to=109.485379%2C18.26767%2C%E6%A4%B0%E6%A2%A6%E9%95%BF%E5%BB%8A%EF%BC%88+%E7%BB%8F%E5%85%B8%E6%B5%B7%E8%BE%B9%E6%97%A5%E8%90%BD%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"foods":[{"day":2,"type":"美食小吃","name":"南山缘起楼素斋","addr":"南山文化旅游区内","lat":18.2975,"lng":109.2098,"note":"午饭直接在景区内吃素斋自助或素面，清淡易消化、免去往返奔波，下雨天也可在此避雨","id":15,"amap_nav_url":"https://uri.amap.com/navigation?to=109.2098%2C18.2975%2C%E5%8D%97%E5%B1%B1%E7%BC%98%E8%B5%B7%E6%A5%BC%E7%B4%A0%E6%96%8B&mode=car&coordinate=gaode&callnative=1"},{"day":2,"type":"美食小吃","name":"三亚第一市场/群众街小吃片区","addr":"三亚市天涯区新建街与群众街一带","lat":18.2485,"lng":109.507,"note":"晚餐或小吃推荐：抱罗粉、椰奶清补凉、海南粉、水果炒冰、椰子鸡火锅（清淡不油腻）","id":16,"amap_nav_url":"https://uri.amap.com/navigation?to=109.507%2C18.2485%2C%E4%B8%89%E4%BA%9A%E7%AC%AC%E4%B8%80%E5%B8%82%E5%9C%BA%2F%E7%BE%A4%E4%BC%97%E8%A1%97%E5%B0%8F%E5%90%83%E7%89%87%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"}],"supplies":[{"day":2,"type":"超市补给","name":"三亚旺豪超市（胜利广场店）","addr":"三亚市天涯区胜利路与建港路交叉口","lat":18.2439,"lng":109.5062,"note":"三亚本地口碑极好的大型超市，特产/水果/干粮齐全，适合采购次日上西岛的干粮和饮用水","id":17,"amap_nav_url":"https://uri.amap.com/navigation?to=109.5062%2C18.2439%2C%E4%B8%89%E4%BA%9A%E6%97%BA%E8%B1%AA%E8%B6%85%E5%B8%82%EF%BC%88%E8%83%9C%E5%88%A9%E5%B9%BF%E5%9C%BA%E5%BA%97%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"rainSpots":[],"parking":[{"fee":"现行收费待确认，以现场公示为准","status":"停车场地图点位可查","id":"nanshan","point_ids":[13,15],"days":[2],"spot":"南山文化旅游区（含观音 / 南山寺 / 素斋）","park":"三亚南山文化旅游区接驳停车场","city":"三亚","addr":"三亚市崖州区如意大道、南山景区大门G225国道南侧停车片区","lat":18.305348,"lng":109.209286,"tip":"按现场分流进入P1—P5自驾停车区，再免费乘接驳车到游客中心；免费的是接驳车，不代表停车免费。不要直接开到不二法门。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B0LKL58OJ0"},{"label":"三亚旅文局停车分流通告","url":"https://lwj.sanya.gov.cn/wljsite/gzdt/202505/099bd94c89ae4c97a011fafbd7a1bebd.shtml"}],"checked":"2026-12-09","day":"Day 2","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=109.209286%2C18.305348%2C%E4%B8%89%E4%BA%9A%E5%8D%97%E5%B1%B1%E6%96%87%E5%8C%96%E6%97%85%E6%B8%B8%E5%8C%BA%E6%8E%A5%E9%A9%B3%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"停车场地图点位可查","id":"coconut","point_ids":[14],"days":[2],"spot":"椰梦长廊（三亚湾）","park":"椰梦长廊停车场","city":"三亚","addr":"三亚市天涯区三亚湾路116号椰梦长廊东南角","lat":18.272941,"lng":109.478684,"tip":"停正规停车场后去海边；若酒店就在三亚湾，优先把车留在酒店步行过去。三亚湾路不可随意临停。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B0HGCUJCYN"}],"checked":"2026-12-09","day":"Day 2","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=109.478684%2C18.272941%2C%E6%A4%B0%E6%A2%A6%E9%95%BF%E5%BB%8A%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}]},{"day":3,"date":"1月4日 周一","city":"三亚湾 · 西岛","hotelDay":2,"route":"肖旗港乘船上西岛（主线） → 天涯镇日落（停航备选：天涯海角）","drive":"单程约 20 分钟（住三亚湾不换酒店）","focus":"西岛乘船慢游（买环岛观光车，渔村 + 牛王岭海景）","skip":"下岛后若累了跳过天涯镇；遇风浪停航无缝切天涯海角","morning":"今日主线：晴好无风时，上午前往【肖旗港码头】乘船上【西岛】（提前1小时实名买门船票，船程约15～20分钟），上岛必买观光车，慢逛渔村、珊瑚墙与牛王岭（约4～5小时）。","afternoon":"下午离岛返岸；若体力充足，顺路开5分钟到【天涯镇】喝茶逛蓝白小巷看日落。若遇风浪停航或老人不想乘船，改走【天涯海角游览区】（0元实名票+观光车）+【天涯镇】。","sunset":"18:10 天涯镇海边或椰梦长廊日落","meals":"午：西岛简餐 + 自带干粮水果 ｜ 晚：三亚湾或第一市场家常菜","stay":"继续住三亚湾（连住第 2 晚，可集中洗一次衣服）","bring":"上西岛必自带面包、卤蛋、香蕉/橘子与温水（岛上餐饮贵且排队），备好晕船贴与身份证原件。","rain":"遇大风停航或下雨取消西岛，改逛室内【三亚海旅免税城】或酒店休整。","spots":[{"day":3,"type":"景点","name":"肖旗港码头（西岛游客中心）","addr":"三亚市天涯区天涯镇马岭社区","lat":18.29168,"lng":109.368977,"note":"Day 3 主线核心：上午从肖旗港乘船上西岛（船程约15-20分钟），务必买岛上观光车，逛渔村、珊瑚墙与牛王岭慢游4～5小时；提前1小时实名购门船票，出发前看天气与航班。","id":24,"amap_nav_url":"https://uri.amap.com/navigation?to=109.368977%2C18.29168%2C%E8%82%96%E6%97%97%E6%B8%AF%E7%A0%81%E5%A4%B4%EF%BC%88%E8%A5%BF%E5%B2%9B%E6%B8%B8%E5%AE%A2%E4%B8%AD%E5%BF%83%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":3,"type":"景点","name":"天涯镇（蓝白海边小镇·日落）","addr":"三亚市天涯区马岭社区天涯镇（地图标记为马岭街94号停车场）","lat":18.304167,"lng":109.338537,"note":"蓝白滨海渔村，距肖旗港仅约5分钟车程；西岛下岛后体力充沛可顺路喝茶看日落，若未上西岛则与天涯海角连逛。免费免预约。","id":25,"amap_nav_url":"https://uri.amap.com/search?keyword=%E5%A4%A9%E6%B6%AF%E9%95%87%20%E9%A9%AC%E5%B2%AD%E8%A1%97&city=%E4%B8%89%E4%BA%9A&callnative=1"},{"id":108,"day":3,"type":"备选","name":"天涯海角游览区（0元票需预约）","addr":"三亚市天涯区天涯镇马岭山脚下","lat":18.294,"lng":109.3502,"note":"三亚标志性5A滨海景区，与肖旗港、天涯镇同在5公里海岸线；若遇风浪西岛停航或长辈不想乘船，改走此处（在“天涯海角游览区”公众号领0元实名票，70岁以上刷身份证直入）。","amap_nav_url":"https://uri.amap.com/navigation?to=109.3502%2C18.294%2C%E5%A4%A9%E6%B6%AF%E6%B5%B7%E8%A7%92%E6%B8%B8%E8%A7%88%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"}],"foods":[],"supplies":[],"rainSpots":[{"day":3,"type":"雨天室内","name":"三亚海旅免税城（雨天室内备选）","addr":"三亚市吉阳区迎宾路303号","lat":18.289958,"lng":109.529055,"note":"下雨或大风停航时的室内备选：空调电梯齐全，好停车、有餐饮和休息区","id":26,"amap_nav_url":"https://uri.amap.com/search?keyword=%E4%B8%89%E4%BA%9A%E6%B5%B7%E6%97%85%E5%85%8D%E7%A8%8E%E5%9F%8E&city=%E4%B8%89%E4%BA%9A&callnative=1"}],"parking":[{"fee":"现行收费待确认，以现场公示为准","status":"需在高德选点核对车行入口","id":"west-island","point_ids":[24],"days":[3],"spot":"西岛（肖旗港码头 · 主线）","park":"肖旗港码头停车场","city":"三亚","addr":"三亚市天涯区三亚湾路肖旗港码头，西岛景区陆地售票处旁","tip":"在高德确认陆地码头停车场入口，不要选海上的“西岛景区”位置；停车后步行到售票处乘船。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B0K2YCK9SK"}],"checked":"2026-12-09","day":"Day 3","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E8%82%96%E6%97%97%E6%B8%AF%E7%A0%81%E5%A4%B4%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"停车场地图点位可查","id":"tianya","point_ids":[25],"days":[3],"spot":"天涯镇（顺路日落）","park":"天涯小镇停车场","city":"三亚","addr":"三亚市天涯区马岭街94号","lat":18.304167,"lng":109.338537,"tip":"停车后步行进镇逛蓝白小巷看日落，勿驶入窄巷；距天涯海角2号停车场仅约5分钟车程。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B0J3ZMWDF8"}],"checked":"2026-12-09","day":"Day 3","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=109.338537%2C18.304167%2C%E5%A4%A9%E6%B6%AF%E5%B0%8F%E9%95%87%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"},{"id":"tianya-haijiao","point_ids":[108],"days":[3],"day":"Day 3","spot":"天涯海角游览区（停航/备选）","park":"天涯海角游览区2号停车场","city":"三亚","addr":"三亚市天涯区天涯海角游览区正对面自驾停车场（另设西门停车场近天涯镇）","lat":18.294874,"lng":109.351734,"fee":"现行收费待确认，以现场公示为准","status":"停车场地图点位可查","tip":"优先停正对面2号停车场进主入口；若想逛完直接衔接天涯镇，也可留意西门停车场（环岛旅游公路与东三街交叉口西南100米，紧邻天涯镇）。","sources":[{"label":"高德地点资料(2号)","url":"https://ditu.amap.com/place/B0FFG9V7XO"},{"label":"高德地点资料(西门)","url":"https://ditu.amap.com/place/B0JRTH16C1"}],"checked":"2026-12-12","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=109.351734%2C18.294874%2C%E5%A4%A9%E6%B6%AF%E6%B5%B7%E8%A7%92%E6%B8%B8%E8%A7%88%E5%8C%BA2%E5%8F%B7%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"需在高德选点核对车行入口","id":"hailv","point_ids":[26],"days":[3],"spot":"三亚海旅免税城（雨天）","park":"三亚海旅免税城停车场","city":"三亚","addr":"三亚市吉阳区迎宾路303号海旅免税城","tip":"选择顾客车库入口；停车收费、免费时长和消费减免需向商场确认，不能沿用旧的“免费停车”说法。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B0G3JZ4K0X"}],"checked":"2026-12-09","day":"Day 3","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E4%B8%89%E4%BA%9A%E6%B5%B7%E6%97%85%E5%85%8D%E7%A8%8E%E5%9F%8E%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"}]},{"day":4,"date":"1月5日 周二","city":"大东海 · 鹿回头","hotelDay":4,"route":"三亚湾 → 大东海 → 半山半岛帆船港 → 鹿回头 → 亚龙湾","drive":"三亚湾→大东海 20 分 → 亚龙湾 30 分","focus":"鹿回头山顶日落与三亚全景夜景（转场入住亚龙湾）","skip":"大东海、半山半岛帆船港（午后轻松垫场，可按体力缩减）","morning":"上午睡到自然醒再退房，中午到【大东海】吃午饭，在海边树荫下坐一会儿（不再去小东海）。","afternoon":"14:30～16:00 顺路逛同在鹿回头半岛的【半山半岛帆船港】（免费平地游艇码头与海边栈道）；16:30 开车仅5分钟到【鹿回头风景区】乘观光车上山看日落夜景，下山后30分钟抵亚龙湾入住。","sunset":"18:10 鹿回头山顶日落与夜景","meals":"午：大东海周边或1号港湾城 ｜ 晚：博后村椰子鸡、糟粕醋火锅或家常菜。","stay":"亚龙湾博后村或湾区外围（1/5～1/6，住 1 晚）","bring":"下午上鹿回头前带点小零食和水。","rain":"大东海 1 号港湾城（大菠萝室内商场）吃饭休息；若雨大雾重能见度差，取消鹿回头直接入住亚龙湾。","spots":[{"day":4,"type":"景点","name":"大东海旅游区","addr":"三亚市吉阳区大东海","lat":18.216916,"lng":109.521678,"note":"上午睡懒觉后到大东海吃午饭或在海边树荫下坐一会儿","id":27,"amap_nav_url":"https://uri.amap.com/navigation?to=109.521678%2C18.216916%2C%E5%A4%A7%E4%B8%9C%E6%B5%B7%E6%97%85%E6%B8%B8%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"},{"id":109,"day":4,"type":"景点","name":"三亚半山半岛帆船港","addr":"三亚市吉阳区鹿回头路16号","lat":18.212406,"lng":109.485532,"note":"距鹿回头景区仅约5分钟车程！免费平地欧式游艇码头与海边栈道，14:30-16:00顺路慢逛歇脚，16:30直接上鹿回头看日落夜景","amap_nav_url":"https://uri.amap.com/navigation?to=109.485532%2C18.212406%2C%E4%B8%89%E4%BA%9A%E5%8D%8A%E5%B1%B1%E5%8D%8A%E5%B2%9B%E5%B8%86%E8%88%B9%E6%B8%AF&mode=car&coordinate=gaode&callnative=1"},{"day":4,"type":"景点","name":"鹿回头风景区（山顶日落+夜景）","addr":"三亚市吉阳区南边海路","lat":18.225499,"lng":109.502527,"note":"16:30乘观光车上山，一次看三亚湾日落和亮灯夜景，不走全程山路；下山后30分钟抵亚龙湾","id":28,"amap_nav_url":"https://uri.amap.com/navigation?to=109.502527%2C18.225499%2C%E9%B9%BF%E5%9B%9E%E5%A4%B4%E9%A3%8E%E6%99%AF%E5%8C%BA%EF%BC%88+%E5%B1%B1%E9%A1%B6%E6%97%A5%E8%90%BD%2B%E5%A4%9C%E6%99%AF%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"foods":[{"day":4,"type":"美食小吃","name":"博后村夜市与家常菜一条街","addr":"三亚市吉阳区博后村主街","lat":18.234571,"lng":109.606331,"note":"晚餐推荐：椰子鸡、糟粕醋火锅（微酸开胃）、现炒家常菜、海南清补凉，人均40-60元","id":29,"amap_nav_url":"https://uri.amap.com/navigation?to=109.606331%2C18.234571%2C%E5%8D%9A%E5%90%8E%E6%9D%91%E5%A4%9C%E5%B8%82%E4%B8%8E%E5%AE%B6%E5%B8%B8%E8%8F%9C%E4%B8%80%E6%9D%A1%E8%A1%97&mode=car&coordinate=gaode&callnative=1"}],"supplies":[],"rainSpots":[{"day":4,"type":"雨天室内","name":"大东海1号港湾城/大菠萝（雨天室内）","addr":"三亚市吉阳区榆亚大道136号","lat":18.222652,"lng":109.529103,"note":"大东海地标室内商场，下雨时吃饭喝茶避雨","id":30,"amap_nav_url":"https://uri.amap.com/search?keyword=1%E5%8F%B7%E6%B8%AF%E6%B9%BE%E5%9F%8E&city=%E4%B8%89%E4%BA%9A&callnative=1"}],"parking":[{"fee":"现行收费待确认，以现场公示为准","status":"需在高德选点核对车行入口","id":"dadonghai","point_ids":[27,30],"days":[4],"spot":"大东海 / 1号港湾城（雨天）","park":"1号港湾城地下停车场","city":"三亚","addr":"三亚市吉阳区榆亚大道136号1号港湾城（大菠萝）","tip":"在高德选择地下车库入口，吃饭后再步行去沙滩；消费减免以商场当日规则为准。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B0FFFH0BX0"}],"checked":"2026-12-09","day":"Day 4","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=1%E5%8F%B7%E6%B8%AF%E6%B9%BE%E5%9F%8E%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"},{"id":"serenity-marina","point_ids":[109],"days":[4],"day":"Day 4","spot":"三亚半山半岛帆船港（顺路）","park":"半山半岛帆船港停车场（选点确认）","city":"三亚","addr":"三亚市吉阳区鹿回头路16号半山半岛帆船港入口周边","fee":"现行收费待确认，以现场公示为准","status":"港区与西南门位置可查；车行入口待选点确认","tip":"距鹿回头山脚仅约5分钟车程；按高德选定港区停车入口停放，步行逛码头和海边栈道后直接上鹿回头看日落。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B03830MRL7"},{"label":"高德西南门资料","url":"https://www.amap.com/place/B0LDTM4YPA"}],"checked":"2026-12-12","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E5%8D%8A%E5%B1%B1%E5%8D%8A%E5%B2%9B%E5%B8%86%E8%88%B9%E6%B8%AF%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"需在高德选点核对车行入口","id":"luhuitou","point_ids":[28],"days":[4],"spot":"鹿回头风景区","park":"鹿回头风景区停车场","city":"三亚","addr":"三亚市吉阳区鹿岭路鹿回头风景区山脚游客中心外","tip":"先在高德核对山脚停车入口，再按现场单行标志行驶。“鹿回头广场停车场”在榆亚路滨河公园，并非山脚入口，不能混用。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B03830MO5N"},{"label":"高德地点资料","url":"https://www.amap.com/place/B0FFHYRYIE"}],"checked":"2026-12-09","day":"Day 4","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E9%B9%BF%E5%9B%9E%E5%A4%B4%E9%A3%8E%E6%99%AF%E5%8C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"}]},{"day":5,"date":"1月6日 周三","city":"亚龙湾 · 海棠湾","hotelDay":5,"route":"亚龙湾(玫瑰谷可选) → 亚龙湾海滩 → 太阳湾 → 海棠湾","drive":"亚龙湾→海棠湾约 35 分钟 (25km)","focus":"亚龙湾海滩看海与踩沙（午后转场海棠湾）","skip":"玫瑰谷、太阳湾公路、后海村外围（任选其一或全跳）","morning":"住博后村出门5分钟即达【亚龙湾国际玫瑰谷】（1月盛花期、平地电瓶车，体力好可顺路逛1小时）；随后5～8分钟到【亚龙湾海滩】（正规停车主选中心广场沙滩停车场；仙人掌旧址未核实勿直去）。太阳湾无路边车位，确认停车场开放再去或跳过。","afternoon":"午饭后前往海棠湾办理入住午休；傍晚可在后海村外围转转，或去林旺夜市吃小吃。","sunset":"东海岸 · 清晨适合看海边日出","meals":"午：博后村或亚龙湾百花谷简餐 ｜ 晚：海棠湾林旺夜市/林旺美食街。","stay":"海棠湾林旺或免税城周边（1/6～1/7，住 1 晚）","bring":"亚龙湾与太阳湾海边平价餐少，车上常备水果、牛奶和饮用水。","rain":"直接去【三亚国际免税城（海棠湾）】，超大室内空间、全程空调电梯和美食城，下雨天老人逛起来最舒服。","spots":[{"id":110,"day":5,"type":"备选","name":"亚龙湾国际玫瑰谷（顺路可选）","addr":"三亚市吉阳区亚龙湾博后村博后北路9号","lat":18.240413,"lng":109.614742,"note":"紧邻博后村住宿区、距亚龙湾海滩仅5-8分钟；1月正值冬季玫瑰盛花期，平地花海配电瓶车，无需预约，长辈赏花拍照省力","amap_nav_url":"https://uri.amap.com/navigation?to=109.614742%2C18.240413%2C%E4%BA%9A%E9%BE%99%E6%B9%BE%E5%9B%BD%E9%99%85%E7%8E%AB%E7%91%B0%E8%B0%B7&mode=car&coordinate=gaode&callnative=1"},{"day":5,"type":"景点","name":"亚龙湾海滩","addr":"三亚市吉阳区亚龙湾","lat":18.222528,"lng":109.628129,"note":"上午海边散步停留1-2小时，沙质细腻平坦","id":36,"amap_nav_url":"https://uri.amap.com/navigation?to=109.628129%2C18.222528%2C%E4%BA%9A%E9%BE%99%E6%B9%BE%E6%B5%B7%E6%BB%A9&mode=car&coordinate=gaode&callnative=1"},{"day":5,"type":"备选","name":"太阳湾公路","addr":"三亚市吉阳区太阳湾路","lat":18.212234,"lng":109.613065,"note":"体力允许再顺路看海，停车以现场管理为准","id":37,"amap_nav_url":"https://uri.amap.com/navigation?to=109.613065%2C18.212234%2C%E5%A4%AA%E9%98%B3%E6%B9%BE%E5%85%AC%E8%B7%AF&mode=car&coordinate=gaode&callnative=1"},{"day":5,"type":"备选","name":"后海村外围","addr":"三亚市海棠区滕海社区","lat":18.27298,"lng":109.729751,"note":"下午短暂停留，不建议住村里","id":38,"amap_nav_url":"https://uri.amap.com/navigation?to=109.729751%2C18.27298%2C%E5%90%8E%E6%B5%B7%E6%9D%91%E5%A4%96%E5%9B%B4&mode=car&coordinate=gaode&callnative=1"}],"foods":[{"day":5,"type":"美食小吃","name":"林旺夜市 & 林旺美食街","addr":"三亚市海棠区林旺大道","lat":18.3084,"lng":109.703,"note":"海棠湾平价吃饭首选：粉汤、炒粉、清补凉、家常热炒、热带水果","id":39,"amap_nav_url":"https://uri.amap.com/navigation?to=109.703%2C18.3084%2C%E6%9E%97%E6%97%BA%E5%A4%9C%E5%B8%82+%26+%E6%9E%97%E6%97%BA%E7%BE%8E%E9%A3%9F%E8%A1%97&mode=car&coordinate=gaode&callnative=1"}],"supplies":[{"day":5,"type":"超市补给","name":"海棠湾林旺农贸市场 & 周边超市","addr":"三亚市海棠区林旺大道","lat":18.3095,"lng":109.7038,"note":"海棠湾平价补给水果、零食和饮用水，价格比海边酒店便宜很多","id":40,"amap_nav_url":"https://uri.amap.com/navigation?to=109.7038%2C18.3095%2C%E6%B5%B7%E6%A3%A0%E6%B9%BE%E6%9E%97%E6%97%BA%E5%86%9C%E8%B4%B8%E5%B8%82%E5%9C%BA+%26+%E5%91%A8%E8%BE%B9%E8%B6%85%E5%B8%82&mode=car&coordinate=gaode&callnative=1"}],"rainSpots":[{"day":5,"type":"雨天室内","name":"三亚国际免税城（雨天室内首选）","addr":"三亚市海棠区海棠北路118号","lat":18.3936,"lng":109.7475,"note":"海棠湾极佳雨天备选：超大室内商业综合体、空调电梯、餐饮齐全，老人逛起来不累","id":41,"amap_nav_url":"https://uri.amap.com/navigation?to=109.7475%2C18.3936%2C%E4%B8%89%E4%BA%9A%E5%9B%BD%E9%99%85%E5%85%8D%E7%A8%8E%E5%9F%8E%EF%BC%88%E9%9B%A8%E5%A4%A9%E5%AE%A4%E5%86%85%E9%A6%96%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"parking":[{"id":"rose-valley","point_ids":[110],"days":[5],"day":"Day 5","spot":"亚龙湾国际玫瑰谷（顺路可选）","park":"亚龙湾国际玫瑰谷停车场（选点确认）","city":"三亚","addr":"三亚市吉阳区亚龙湾博后村博后北路9号景区正门外","fee":"现行收费待确认，以现场公示为准","status":"官方地址已核实；车行入口待选点确认","tip":"位于博后村旁（不靠海边），距亚龙湾海滩约3公里；导航搜“亚龙湾国际玫瑰谷停车场”，勿仅搜“亚龙湾”。","sources":[{"label":"亚龙湾度假区官网介绍","url":"http://www.yalongbay.net/content/2023-06/27/content_614367.htm"}],"checked":"2026-12-12","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E4%BA%9A%E9%BE%99%E6%B9%BE%E5%9B%BD%E9%99%85%E7%8E%AB%E7%91%B0%E8%B0%B7%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"停车场地图点位可查","id":"yalong","point_ids":[36],"days":[5],"spot":"亚龙湾海滩","park":"亚龙湾中心广场沙滩停车场","city":"三亚","addr":"三亚市吉阳区龙海路与亚龙湾路交叉口东100米","lat":18.231465,"lng":109.645969,"tip":"作为正规停车主选；官方说滨海世界公园免费开放、提供300个车位，并未明确承诺停车免费。海滩免费不等于停车免费。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B0MB3DFSCZ"},{"label":"亚龙湾度假区出行提醒","url":"http://www.yalongbay.net/content/2026-02/14/content_631884.htm"}],"checked":"2026-12-09","day":"Day 5","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=109.645969%2C18.231465%2C%E4%BA%9A%E9%BE%99%E6%B9%BE%E4%B8%AD%E5%BF%83%E5%B9%BF%E5%9C%BA%E6%B2%99%E6%BB%A9%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"},{"fee":"你提供的免费停车线索；当前开放和免费均未核实","status":"旧址有拆除 / 改造信息，不能保证可进入","id":"cactus","point_ids":[36],"days":[5],"spot":"亚龙湾仙人掌酒店旧址（免费线索）","park":"凯莱仙人掌度假酒店旧址停车区域","city":"三亚","addr":"三亚市吉阳区亚龙湾国家旅游度假区，凯莱仙人掌度假酒店旧址（蝴蝶谷站附近）","alternative":true,"nav_label":"查询旧址（先确认）","tip":"保留线索但不作为默认停车点。出发前请酒店或亚龙湾旅游服务中心0898-88561671确认；围挡、施工或不开放就改用中心广场沙滩停车场，不进入废弃建筑。","sources":[{"label":"酒店历史位置资料（非开放证明）","url":"https://hotel.eztravel.com.tw/detail?CityName=sanya&CityID=43&HotelID=346766"},{"label":"2026年11月旧址土地变更报道","url":"https://news.qq.com/rain/a/20261112A0BMMF00"}],"checked":"2026-12-09","day":"Day 5","amap_nav_url":"https://uri.amap.com/search?keyword=%E5%87%AF%E8%8E%B1%E4%BB%99%E4%BA%BA%E6%8E%8C%E5%BA%A6%E5%81%87%E9%85%92%E5%BA%97&city=%E4%B8%89%E4%BA%9A&callnative=1","search_keyword":"凯莱仙人掌度假酒店"},{"fee":"现行收费待确认，以现场公示为准","status":"入口 / 开放须确认","id":"sun-bay","point_ids":[37],"days":[5],"spot":"太阳湾公路（备选）","park":"太阳湾停车场","city":"三亚","addr":"三亚市吉阳区太阳湾路，太阳湾停车场（须在高德核对当日开放入口）","tip":"政府答复明确太阳湾路不设路边停车位，原画线位已移除；观景平台也不能当停车位。车位有限，高峰建议留车亚龙湾后打车，或直接取消，不为拍照临停。","sources":[{"label":"吉阳区政府道路管理答复","url":"https://jy.sanya.gov.cn/jyqsite/rdjy/202508/d356adfa643947e687fd0e4289e24cc9.shtml"},{"label":"亚龙湾度假区出行提醒","url":"http://www.yalongbay.net/content/2026-02/14/content_631884.htm"}],"checked":"2026-12-09","day":"Day 5","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E5%A4%AA%E9%98%B3%E6%B9%BE%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"停车场地图点位可查","id":"houhai","point_ids":[38],"days":[5],"spot":"后海村外围（备选，不上蜈支洲岛）","park":"蜈支洲岛旅游风景区生态停车场","city":"三亚","addr":"三亚市海棠区海棠湾镇106乡道，蜈支洲岛陆地码头 / 后海村外围","lat":18.270823,"lng":109.725381,"tip":"先确认仅逛后海能否停车及开放入口；停在陆地外围步行进村，不要导航到海上的蜈支洲岛。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B0FFKKY7EV"}],"checked":"2026-12-09","day":"Day 5","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=109.725381%2C18.270823%2C%E8%9C%88%E6%94%AF%E6%B4%B2%E5%B2%9B%E6%97%85%E6%B8%B8%E9%A3%8E%E6%99%AF%E5%8C%BA%E7%94%9F%E6%80%81%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"需在高德选点核对车行入口","id":"cdf","point_ids":[41],"days":[5,6],"spot":"三亚国际免税城（海棠湾 / 雨天）","park":"cdf三亚国际免税城AB区地下停车场","city":"三亚","addr":"三亚市海棠区海棠北路118号cdf三亚国际免税城AB区B1层","tip":"选择顾客车库入口，不要误选物流停车场。未取得官方现行免费承诺，入场先看收费牌；与迎宾路海旅免税城是两家商场。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B0H6LCFL0B"},{"label":"高德地点资料","url":"https://www.amap.com/place/B0MG1ZSG2A"}],"checked":"2026-12-09","day":"Day 5 / Day 6","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=cdf%E4%B8%89%E4%BA%9A%E5%9B%BD%E9%99%85%E5%85%8D%E7%A8%8E%E5%9F%8EAB%E5%8C%BA%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"}]},{"day":6,"date":"1月7日 周四","city":"海棠湾 · 清水湾","hotelDay":6,"route":"海棠湾 → 陵水清水湾","drive":"海棠湾→清水湾约 50 分钟 (35km)","focus":"海棠湾休整转场 + 陵水清水湾沙滩与自由灯塔","skip":"上午海棠湾免税城（想多睡可直接跳过）","morning":"上午在海棠湾酒店睡到自然醒，或去免税城补逛。","afternoon":"午后开车前往陵水清水湾；先在【英州农贸市场/雅都荟商超】做第 2 次主力补给，下午逛【清水湾沙滩】与自由灯塔外围。","sunset":"东海岸 · 傍晚晚霞与次日日出","meals":"午：海棠湾免税城美食城或林旺 ｜ 晚：陵水英州镇家常菜/农贸市场小吃。","stay":"清水湾雅都荟 / 英州（1/7～1/8，住1晚）","bring":"在英州补齐中段饮用水、常温奶与新鲜热带水果。","rain":"清水湾雅都荟商业街室内吃饭喝茶 + 酒店休整。","spots":[{"day":6,"type":"景点","name":"陵水清水湾 & 自由灯塔","addr":"陵水黎族自治县英州镇清水湾","lat":18.390129,"lng":109.881973,"note":"沙滩平缓适合老人散步，傍晚看晚霞、次日清晨看日出；灯塔外围视现场管理参观","id":47,"amap_nav_url":"https://uri.amap.com/navigation?to=109.881973%2C18.390129%2C%E9%99%B5%E6%B0%B4%E6%B8%85%E6%B0%B4%E6%B9%BE+%26+%E8%87%AA%E7%94%B1%E7%81%AF%E5%A1%94&mode=car&coordinate=gaode&callnative=1"}],"foods":[{"day":6,"type":"美食小吃","name":"英州农贸市场周边小吃","addr":"陵水黎族自治县英州镇英海大道","lat":18.4228,"lng":109.8588,"note":"推荐：陵水酸粉、椰子饭、本地白切鸭/家常菜，以及农贸市场现买新鲜热带水果","id":48,"amap_nav_url":"https://uri.amap.com/navigation?to=109.8588%2C18.4228%2C%E8%8B%B1%E5%B7%9E%E5%86%9C%E8%B4%B8%E5%B8%82%E5%9C%BA%E5%91%A8%E8%BE%B9%E5%B0%8F%E5%90%83&mode=car&coordinate=gaode&callnative=1"}],"supplies":[{"day":6,"type":"超市补给","name":"【主力补给2】陵水英州农贸市场 & 雅都荟商超","addr":"陵水黎族自治县英州镇英海大道/清水湾大道","lat":18.4232,"lng":109.8595,"note":"中段主力补给：镇区好停车，热带水果新鲜便宜，补充饮用水、牛奶和香水湾路上零食","id":49,"amap_nav_url":"https://uri.amap.com/navigation?to=109.8595%2C18.4232%2C%E3%80%90%E4%B8%BB%E5%8A%9B%E8%A1%A5%E7%BB%992%E3%80%91%E9%99%B5%E6%B0%B4%E8%8B%B1%E5%B7%9E%E5%86%9C%E8%B4%B8%E5%B8%82%E5%9C%BA+%26+%E9%9B%85%E9%83%BD%E8%8D%9F%E5%95%86%E8%B6%85&mode=car&coordinate=gaode&callnative=1"}],"rainSpots":[],"parking":[{"fee":"现行收费待确认，以现场公示为准","status":"需在高德选点核对车行入口","id":"cdf","point_ids":[41],"days":[5,6],"spot":"三亚国际免税城（海棠湾 / 雨天）","park":"cdf三亚国际免税城AB区地下停车场","city":"三亚","addr":"三亚市海棠区海棠北路118号cdf三亚国际免税城AB区B1层","tip":"选择顾客车库入口，不要误选物流停车场。未取得官方现行免费承诺，入场先看收费牌；与迎宾路海旅免税城是两家商场。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B0H6LCFL0B"},{"label":"高德地点资料","url":"https://www.amap.com/place/B0MG1ZSG2A"}],"checked":"2026-12-09","day":"Day 5 / Day 6","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=cdf%E4%B8%89%E4%BA%9A%E5%9B%BD%E9%99%85%E5%85%8D%E7%A8%8E%E5%9F%8EAB%E5%8C%BA%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"需在高德选点核对车行入口","id":"haitang-square","point_ids":[],"days":[6],"spot":"海棠湾海边（可选）","park":"海棠湾广场北侧停车场","city":"三亚","addr":"三亚市海棠区海棠湾广场北侧，海岸大道 / 海棠南路附近","tip":"核对北侧停车场入口后再导航；海边只散步不下水，不把海边道路当免费停车位。","sources":[{"label":"停车场位置资料","url":"https://ditu.city8.com/sy/transport/81ftqd6c6wvwb2313c_address?map"}],"checked":"2026-12-09","day":"Day 6","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E6%B5%B7%E6%A3%A0%E6%B9%BE%E5%B9%BF%E5%9C%BA%E5%8C%97%E4%BE%A7%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%89%E4%BA%9A&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"项目位置可查；入口 / 开放须确认","id":"qingshui","point_ids":[47],"days":[6],"spot":"清水湾海滩 / 自由灯塔外围","park":"清水湾游艇码头停车场","city":"陵水","addr":"陵水黎族自治县清水湾大道，清水湾旅游度假区A09-2A区游艇码头","tip":"政府有停车场改造规划资料，但不能据此保证当前免费开放。选好实际入口后按步行导航评估到海滩的距离；灯塔堤坝远且可能限流，老人可只看外围。","sources":[{"label":"陵水县政府停车场项目公示","url":"https://lingshui.hainan.gov.cn/xxgk_57512/0400/202502/t20250205_3811401.html"}],"checked":"2026-12-09","day":"Day 6","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E6%B8%85%E6%B0%B4%E6%B9%BE%E6%B8%B8%E8%89%87%E7%A0%81%E5%A4%B4%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E9%99%B5%E6%B0%B4&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"需在高德选点核对车行入口","id":"yaduhui","point_ids":[],"days":[6],"spot":"清水湾雅都荟（雨天 / 用餐）","park":"清水湾雅都荟商业街停车场","city":"陵水","addr":"陵水黎族自治县清水湾大道雅都荟商业街（岭海酒店所在商业区）","tip":"这是商业街停车点，不是自由灯塔旁停车场；前往灯塔需重新评估车程和步行距离。","sources":[{"label":"同址岭海酒店资料","url":"https://hotels.ctrip.com/hotels/detail/?hotelId=129926205&checkIn=2027-01-07&checkOut=2027-01-08"}],"checked":"2026-12-09","day":"Day 6","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E6%B8%85%E6%B0%B4%E6%B9%BE%E9%9B%85%E9%83%BD%E8%8D%9F%E5%95%86%E4%B8%9A%E8%A1%97%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E9%99%B5%E6%B0%B4&callnative=1"}]},{"day":7,"date":"1月8日 周五","city":"新村港 · 香水湾","hotelDay":7,"route":"清水湾退房 → 海南疍家博物馆 & 新村港 → 香水湾入住","drive":"清水湾至疍家博物馆约8～14公里，留15～30分钟；新村至香水湾约30公里，留35～50分钟","focus":"海南疍家博物馆（免费全室内）+ 新村港渔排与陵水酸粉","skip":"香水湾11号沙滩（下午入住香水湾后在酒店附近看海即可）","morning":"清水湾退房，带好背包和预约凭证。上午游海南疍家博物馆（约1～1.5小时），顺路看新村港渔排，在镇上吃陵水酸粉。","afternoon":"午饭后直接北上香水湾，到所订酒店停车、入住和午休。傍晚可从酒店附近的开放入口散步，不必专程去11号沙滩。","sunset":"香水湾 · 酒店附近看晚霞，或次晨再看海","meals":"午：新村镇陵水酸粉或码头家常菜 ｜ 晚：香水湾酒店附近的家常菜。","stay":"香水湾（1/8～1/9，住1晚）","bring":"每人一个背包，身份证、常用药和水杯随身带。到香水湾先问所订酒店的车位及海滩步行入口。","rain":"保留室内博物馆，取消渔港和海边步行；午饭后照常前往香水湾酒店休息。","spots":[{"id":111,"day":7,"type":"景点","name":"海南疍家博物馆（免费全室内）","addr":"陵水黎族自治县新村镇疏港大道","lat":18.417224,"lng":109.979375,"note":"紧邻新村港！全国首座疍家主题综合博物馆，全室内恒温好走，雨天亦极佳；免费但需在“海南疍家博物馆”公众号实名预约（周一闭馆，Day 7周五开放）","amap_nav_url":"https://uri.amap.com/navigation?to=109.979375%2C18.417224%2C%E6%B5%B7%E5%8D%97%E7%96%8D%E5%AE%B6%E5%8D%9A%E7%89%A9%E9%A6%86&mode=car&coordinate=gaode&callnative=1"},{"day":7,"type":"景点","name":"陵水新村港/新村镇","addr":"陵水黎族自治县新村镇疏港大道","lat":18.416376,"lng":109.979899,"note":"距海南疍家博物馆仅几百米，参观完博物馆顺路看渔排港湾、吃陵水酸粉，不赶南湾猴岛","id":55,"amap_nav_url":"https://uri.amap.com/navigation?to=109.979899%2C18.416376%2C%E9%99%B5%E6%B0%B4%E6%96%B0%E6%9D%91%E6%B8%AF%2F%E6%96%B0%E6%9D%91%E9%95%87&mode=car&coordinate=gaode&callnative=1"},{"id":121,"day":7,"type":"景点","name":"香水湾旅游度假区（1/8 住宿片区）","addr":"陵水黎族自治县光坡镇香水湾B区N-20号","lat":18.535436,"lng":110.111783,"note":"这里是度假区参考点，不是酒店或沙滩停车入口。入住请导航到所订酒店，问前台最近的开放海滩入口；下午或次晨步行看海即可。","amap_nav_url":"https://www.amap.com/place/B0IKVRI25R"}],"foods":[{"day":7,"type":"美食小吃","name":"新村镇陵水酸粉 & 码头海鲜家常菜","addr":"陵水黎族自治县新村镇解放路/码头一带","lat":18.4185,"lng":109.9785,"note":"必吃正宗陵水酸粉（可嘱咐老板少辣/免辣），午饭可在码头边选明码标价小馆吃白灼虾、清蒸鱼","id":56,"amap_nav_url":"https://uri.amap.com/navigation?to=109.9785%2C18.4185%2C%E6%96%B0%E6%9D%91%E9%95%87%E9%99%B5%E6%B0%B4%E9%85%B8%E7%B2%89+%26+%E7%A0%81%E5%A4%B4%E6%B5%B7%E9%B2%9C%E5%AE%B6%E5%B8%B8%E8%8F%9C&mode=car&coordinate=gaode&callnative=1"}],"supplies":[],"rainSpots":[],"parking":[{"id":"tanka-museum","point_ids":[111],"days":[7],"day":"Day 7","spot":"海南疍家博物馆（顺路核心）","park":"海南疍家博物馆停车场（选点确认）","city":"陵水","addr":"陵水黎族自治县新村镇疏港大道海南疍家博物馆院区/周边","fee":"现行收费待确认，以现场公示为准","status":"馆址高德点位可查；车行入口待选点确认","tip":"紧邻新村港（距南湾猴岛生态停车场亦很近），先在高德确认馆区停车入口，参观完顺路吃陵水酸粉。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B0J1BUPSZA"},{"label":"博物馆官网","url":"https://www.tankamuseum.com/"}],"checked":"2026-12-12","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E6%B5%B7%E5%8D%97%E7%96%8D%E5%AE%B6%E5%8D%9A%E7%89%A9%E9%A6%86%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E9%99%B5%E6%B0%B4&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"停车场地图点位可查","id":"xincun","point_ids":[55,56],"days":[7],"spot":"新村港 / 新村镇","park":"南湾猴岛生态旅游区生态停车场","city":"陵水","addr":"陵水黎族自治县新村镇望海大道1号，南湾猴岛生态旅游区陆地入口","lat":18.410301,"lng":109.971295,"tip":"仅逛新村港、不上猴岛，先问停车场是否接待仅停车车辆；停车后步行游港，勿占渔港作业区。春节临时停车安排不能套用到1月8日。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B0329001GU"}],"checked":"2026-12-09","day":"Day 7","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=109.971295%2C18.410301%2C%E5%8D%97%E6%B9%BE%E7%8C%B4%E5%B2%9B%E7%94%9F%E6%80%81%E6%97%85%E6%B8%B8%E5%8C%BA%E7%94%9F%E6%80%81%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"第三方导航线索，入口 / 开放待确认","id":"xiangshui","point_ids":[121],"days":[7,8],"spot":"香水湾海滩（公共停车线索）","park":"香水湾11号沙滩停车场","city":"陵水","addr":"陵水黎族自治县香水湾北段11号沙滩入口附近（具体车行入口待确认）","tip":"11号沙滩是第三方停车线索，不是度假区标记所在车位。先在高德核对入口；未开放、车满或步行太远就跳过，不在弯道停车。","sources":[{"label":"第三方滨海公路停车指引","url":"https://chinagotrip.com/destinations/hainan/lingshui/attractions/xiangshui-bay-coastal-road"}],"checked":"2026-12-09","day":"Day 7 / Day 8","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E9%A6%99%E6%B0%B4%E6%B9%BE11%E5%8F%B7%E6%B2%99%E6%BB%A9%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E9%99%B5%E6%B0%B4&callnative=1"},{"fee":"官网明确：仅住店客人免费；非住客需先获准并询价","status":"酒店官网停车政策","id":"xiangshui-hotel","point_ids":[121],"days":[7,8],"spot":"香水湾停车备选（有条件免费）","park":"海南香水湾假日酒店室外停车场","city":"陵水","addr":"陵水黎族自治县香水湾大道1号","alternative":true,"tip":"只有入住香水湾假日酒店才适用其住客免费政策；住其他酒店先问自己酒店的车位和收费，不要直接开进假日酒店。","sources":[{"label":"IHG酒店官网停车说明","url":"https://www.ihg.com.cn/holidayinn/hotels/cn/zh/lingshui/lqshx/hoteldetail/directions"}],"checked":"2026-12-09","day":"Day 7 / Day 8","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E6%B5%B7%E5%8D%97%E9%A6%99%E6%B0%B4%E6%B9%BE%E5%81%87%E6%97%A5%E9%85%92%E5%BA%97%E5%AE%A4%E5%A4%96%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E9%99%B5%E6%B0%B4&callnative=1"}]},{"day":8,"date":"1月9日 周六","city":"香水湾 · 石梅湾","hotelDay":8,"route":"香水湾晨景、退房 → 日月湾可选 → 石梅湾九里","drive":"香水湾度假区经日月湾海门至石梅湾九里约28公里，留35～50分钟，不含停留","focus":"香水湾晨景转场 + 石梅湾海滩与凤凰九里书屋慢生活","skip":"日月湾短停、分界洲岛（若 Day 3 没去成西岛且晴好无风可替补上岛）","morning":"可在香水湾住处附近看晨光，早餐后退房北上。日月湾海门可短停；若选择分界洲岛则替换日月湾，下岛直接去石梅湾。","afternoon":"中午在九里吃饭，入住石梅湾原地午休；傍晚可逛海边或凤凰九里书屋，今天不去兴隆。","sunset":"石梅湾 · 海边散步看晚霞","meals":"午：石梅湾九里简餐（若上岛则岛上简餐） ｜ 晚：九里商业街家常菜或后安粉。","stay":"石梅湾外围 / 九里社区（1/9～1/12，连住 3 晚，含 Day 10 机动日）","bring":"沿海短停前备水；若前面已去西岛，不再安排上岛。路程以当天实际酒店和停车入口为准，停车另算。","rain":"风大或下雨直接去石梅湾，选择凤凰九里书屋或酒店休息，不赶海边。","spots":[{"id":121,"day":7,"type":"景点","name":"香水湾旅游度假区（1/8 住宿片区）","addr":"陵水黎族自治县光坡镇香水湾B区N-20号","lat":18.535436,"lng":110.111783,"note":"这里是度假区参考点，不是酒店或沙滩停车入口。入住请导航到所订酒店，问前台最近的开放海滩入口；下午或次晨步行看海即可。","amap_nav_url":"https://www.amap.com/place/B0IKVRI25R"},{"day":8,"type":"备选","name":"分界洲岛游客中心","addr":"陵水黎族自治县东线高速牛岭出口，分界洲岛陆地码头1号停车场","lat":18.587472,"lng":110.179626,"note":"从香水湾退房后，若此前未上岛、当天开航且长辈适合乘船，可用分界洲岛替换日月湾；下岛直接去石梅湾。","id":61,"amap_nav_url":"https://uri.amap.com/navigation?to=110.179626%2C18.587472%2C%E5%88%86%E7%95%8C%E6%B4%B2%E5%B2%9B%E6%99%AF%E5%8C%BA1%E5%8F%B7%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"},{"id":112,"day":8,"type":"景点","name":"日月湾椰林海滨公路（顺路观景）","addr":"万宁市礼纪镇日月湾海门游览区","lat":18.626002,"lng":110.215086,"note":"香水湾去石梅湾途中可绕到海门看椰林海浪，正规停车后短停15～20分钟；不必下车，累了直接去酒店。","amap_nav_url":"https://uri.amap.com/navigation?to=110.215086%2C18.626002%2C%E6%97%A5%E6%9C%88%E6%B9%BE%E6%B5%B7%E9%97%A8%E6%B8%B8%E8%A7%88%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"},{"day":8,"type":"景点","name":"石梅湾海滩（清晨看日出）","addr":"万宁市礼纪镇石梅湾","lat":18.670349,"lng":110.266305,"note":"石梅湾连住两晚，下午可从住处散步看海；清晨有精神再看日出。","id":70,"amap_nav_url":"https://uri.amap.com/navigation?to=110.266305%2C18.670349%2C%E7%9F%B3%E6%A2%85%E6%B9%BE%E6%B5%B7%E6%BB%A9%EF%BC%88%E6%B8%85%E6%99%A8%E7%9C%8B%E6%97%A5%E5%87%BA%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"foods":[{"day":8,"type":"美食小吃","name":"石梅湾九里商业街（海南家常菜/后安粉）","addr":"万宁市礼纪镇华润石梅湾九里商业街","lat":18.6736,"lng":110.2898,"note":"周边停车方便，有后安粉（万宁特色，胡椒猪骨汤米粉，暖胃不辣）、清补凉及家常炒菜","id":71,"amap_nav_url":"https://uri.amap.com/navigation?to=110.2898%2C18.6736%2C%E7%9F%B3%E6%A2%85%E6%B9%BE%E4%B9%9D%E9%87%8C%E5%95%86%E4%B8%9A%E8%A1%97%EF%BC%88%E6%B5%B7%E5%8D%97%E5%AE%B6%E5%B8%B8%E8%8F%9C%2F%E5%90%8E%E5%AE%89%E7%B2%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"supplies":[],"rainSpots":[{"day":8,"type":"雨天室内","name":"石梅湾凤凰九里书屋（雨天室内备选）","addr":"万宁市礼纪镇石梅湾海边","lat":18.6712,"lng":110.2818,"note":"海南最美海边书屋，下雨天带老人在室内喝茶看书听海浪非常惬意","id":72,"amap_nav_url":"https://uri.amap.com/navigation?to=110.2818%2C18.6712%2C%E7%9F%B3%E6%A2%85%E6%B9%BE%E5%87%A4%E5%87%B0%E4%B9%9D%E9%87%8C%E4%B9%A6%E5%B1%8B%EF%BC%88%E9%9B%A8%E5%A4%A9%E5%AE%A4%E5%86%85%E5%A4%87%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"parking":[{"fee":"现行收费待确认，以现场公示为准","status":"第三方导航线索，入口 / 开放待确认","id":"xiangshui","point_ids":[121],"days":[7,8],"spot":"香水湾海滩（公共停车线索）","park":"香水湾11号沙滩停车场","city":"陵水","addr":"陵水黎族自治县香水湾北段11号沙滩入口附近（具体车行入口待确认）","tip":"11号沙滩是第三方停车线索，不是度假区标记所在车位。先在高德核对入口；未开放、车满或步行太远就跳过，不在弯道停车。","sources":[{"label":"第三方滨海公路停车指引","url":"https://chinagotrip.com/destinations/hainan/lingshui/attractions/xiangshui-bay-coastal-road"}],"checked":"2026-12-09","day":"Day 7 / Day 8","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E9%A6%99%E6%B0%B4%E6%B9%BE11%E5%8F%B7%E6%B2%99%E6%BB%A9%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E9%99%B5%E6%B0%B4&callnative=1"},{"fee":"官网明确：仅住店客人免费；非住客需先获准并询价","status":"酒店官网停车政策","id":"xiangshui-hotel","point_ids":[121],"days":[7,8],"spot":"香水湾停车备选（有条件免费）","park":"海南香水湾假日酒店室外停车场","city":"陵水","addr":"陵水黎族自治县香水湾大道1号","alternative":true,"tip":"只有入住香水湾假日酒店才适用其住客免费政策；住其他酒店先问自己酒店的车位和收费，不要直接开进假日酒店。","sources":[{"label":"IHG酒店官网停车说明","url":"https://www.ihg.com.cn/holidayinn/hotels/cn/zh/lingshui/lqshx/hoteldetail/directions"}],"checked":"2026-12-09","day":"Day 7 / Day 8","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E6%B5%B7%E5%8D%97%E9%A6%99%E6%B0%B4%E6%B9%BE%E5%81%87%E6%97%A5%E9%85%92%E5%BA%97%E5%AE%A4%E5%A4%96%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E9%99%B5%E6%B0%B4&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"停车场地图点位可查","id":"boundary-island","point_ids":[61],"days":[8],"spot":"分界洲岛（备选）","park":"分界洲岛景区1号停车场","city":"陵水","addr":"陵水黎族自治县东线高速公路牛岭出口，分界洲岛陆地码头附近","lat":18.587472,"lng":110.179626,"tip":"车留在陆地停车场，再步行到码头；不要把海岛或岛上游客中心作为自驾目的地。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B0FFFINUVB"}],"checked":"2026-12-09","day":"Day 8","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=110.179626%2C18.587472%2C%E5%88%86%E7%95%8C%E6%B4%B2%E5%B2%9B%E6%99%AF%E5%8C%BA1%E5%8F%B7%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"},{"id":"riyue-bay","point_ids":[112],"days":[8],"day":"Day 8","spot":"日月湾椰林海滨公路（顺路观景）","park":"日月湾海门游览区停车点","city":"万宁","addr":"万宁市日月湾海门游览区西南角","lat":18.626382,"lng":110.215398,"fee":"现行收费待确认，以现场公示为准","status":"停车场地图点位可查","tip":"顺路短停看椰林海浪请停正规停车点，严禁在沿海公路弯道或行车道临时停车拍照。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B0H1HSSJ3E"}],"checked":"2026-12-12","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=110.215398%2C18.626382%2C%E6%97%A5%E6%9C%88%E6%B9%BE%E6%B5%B7%E9%97%A8%E6%B8%B8%E8%A7%88%E5%8C%BA%E5%81%9C%E8%BD%A6%E7%82%B9&mode=car&coordinate=gaode&callnative=1"},{"fee":"公告转述：20分钟内免费；首小时¥10，其后¥5/小时，24小时封顶¥80","status":"2026-11-20起调价报道，仍须核对现场价","id":"shimei","point_ids":[70,71,72],"days":[8,9,10],"spot":"石梅湾海滩 / 凤凰九里书屋 / 九里商业街","park":"石梅湾文化海湾停车场","city":"万宁","addr":"万宁市石梅湾旅游度假区滨海路文化海湾停车场","tip":"不是原来的“¥5～10/次”。商业街和海边书屋不一定靠同一入口，按实际步行导航选车位，不承诺步行3分钟。","sources":[{"label":"2026年10月停车调价公告转述","url":"https://feng.ifeng.com/c/8xTnlMfGngl"},{"label":"海南旅文厅文化海湾开放报道","url":"https://lwt.hainan.gov.cn/ywdt/sxkx/202606/t20260627_4100576.html"}],"checked":"2026-12-09","day":"Day 8 / Day 9 / Day 10","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E7%9F%B3%E6%A2%85%E6%B9%BE%E6%96%87%E5%8C%96%E6%B5%B7%E6%B9%BE%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%87%E5%AE%81&callnative=1"}]},{"day":9,"date":"1月10日 周日","city":"兴隆 · 石梅湾","hotelDay":8,"route":"石梅湾 → 兴隆植物园 / 巴厘村 → 兴隆午饭 → 回石梅湾","drive":"九里至兴隆镇中心约15公里，至植物园约17公里；单程留20～35分钟","focus":"兴隆热带植物园（或巴厘村）+ 兴隆南洋菜与归侨老爸茶","skip":"植物园与巴厘村二选一即可，不贪多","morning":"不退房，轻装去兴隆热带植物园；偏爱侨乡文化可改游附近的巴厘村，两者择一为主。","afternoon":"镇上吃南洋小吃或喝归侨老爸茶后回石梅湾午休，不为牧场、灯塔再出车。","sunset":"石梅湾 · 在住处附近散步","meals":"午：兴隆南洋风味老店 / 归侨老爸茶 ｜ 晚：石梅湾九里商业街。","stay":"石梅湾原酒店（连住第 2 晚）","bring":"带点小点心和温水进植物园即可。","rain":"兴隆可改喝老爸茶；不想出车就在凤凰九里书屋看海。","spots":[{"day":9,"type":"景点","name":"兴隆热带植物园","addr":"万宁市兴隆华侨旅游经济区","lat":18.733095,"lng":110.196438,"note":"从石梅湾凤凰九里书屋到植物园停车场单程约17公里，按20～35分钟安排，停车另算。可乘观光车；与巴厘村择一为主。","id":69,"amap_nav_url":"https://uri.amap.com/navigation?to=110.196438%2C18.733095%2C%E5%85%B4%E9%9A%86%E7%83%AD%E5%B8%A6%E6%A4%8D%E7%89%A9%E5%9B%AD&mode=car&coordinate=gaode&callnative=1"},{"id":113,"day":9,"type":"备选","name":"兴隆巴厘村（归侨南洋风情）","addr":"万宁市兴隆华侨农场工业大道合口旅游区1号","lat":18.728437,"lng":110.205908,"note":"距兴隆镇老爸茶和热带植物园仅约5分钟；印尼巴厘与归侨文化主题园，平缓紧凑无需电瓶车，步行1-1.5小时，现场或OTA购票免预约","amap_nav_url":"https://uri.amap.com/navigation?to=110.205908%2C18.728437%2C%E4%B8%87%E5%AE%81%E5%B7%B4%E5%8E%98%E6%9D%91&mode=car&coordinate=gaode&callnative=1"}],"foods":[{"day":9,"type":"美食小吃","name":"兴隆南洋风味（老店）","addr":"万宁市兴隆生中路32号","lat":18.74837,"lng":110.20598,"note":"从石梅湾凤凰九里书屋到兴隆镇中心（南洋风味老店一带）单程约15公里。游兴隆当天在镇上吃午饭，下午回石梅湾。","id":62,"amap_nav_url":"https://uri.amap.com/navigation?to=110.20598%2C18.74837%2C%E5%85%B4%E9%9A%86%E5%8D%97%E6%B4%8B%E9%A3%8E%E5%91%B3%EF%BC%88%E8%80%81%E5%BA%97%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":9,"type":"美食小吃","name":"兴隆归侨老爸茶餐厅（雨天绝佳去处）","addr":"万宁市兴隆工业大道（归侨酒店楼下）","lat":18.74595,"lng":110.21358,"note":"从凤凰九里书屋驾车约14公里；放在植物园或巴厘村之后，午饭或喝茶后回石梅湾，不必另跑一趟。","id":63,"amap_nav_url":"https://uri.amap.com/navigation?to=110.21358%2C18.74595%2C%E5%85%B4%E9%9A%86%E5%BD%92%E4%BE%A8%E8%80%81%E7%88%B8%E8%8C%B6%E9%A4%90%E5%8E%85%EF%BC%88%E9%9B%A8%E5%A4%A9%E7%BB%9D%E4%BD%B3%E5%8E%BB%E5%A4%84%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":8,"type":"美食小吃","name":"石梅湾九里商业街（海南家常菜/后安粉）","addr":"万宁市礼纪镇华润石梅湾九里商业街","lat":18.6736,"lng":110.2898,"note":"周边停车方便，有后安粉（万宁特色，胡椒猪骨汤米粉，暖胃不辣）、清补凉及家常炒菜","id":71,"amap_nav_url":"https://uri.amap.com/navigation?to=110.2898%2C18.6736%2C%E7%9F%B3%E6%A2%85%E6%B9%BE%E4%B9%9D%E9%87%8C%E5%95%86%E4%B8%9A%E8%A1%97%EF%BC%88%E6%B5%B7%E5%8D%97%E5%AE%B6%E5%B8%B8%E8%8F%9C%2F%E5%90%8E%E5%AE%89%E7%B2%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"supplies":[{"day":9,"type":"超市补给","name":"万宁兴隆镇中心超市/农贸市场","addr":"万宁市兴隆镇兴生中路一带","lat":18.749,"lng":110.2075,"note":"可补给日常饮水、牛奶，顺便买当地正宗兴隆咖啡粉和胡椒粉","id":64,"amap_nav_url":"https://uri.amap.com/navigation?to=110.2075%2C18.749%2C%E4%B8%87%E5%AE%81%E5%85%B4%E9%9A%86%E9%95%87%E4%B8%AD%E5%BF%83%E8%B6%85%E5%B8%82%2F%E5%86%9C%E8%B4%B8%E5%B8%82%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}],"rainSpots":[{"day":8,"type":"雨天室内","name":"石梅湾凤凰九里书屋（雨天室内备选）","addr":"万宁市礼纪镇石梅湾海边","lat":18.6712,"lng":110.2818,"note":"海南最美海边书屋，下雨天带老人在室内喝茶看书听海浪非常惬意","id":72,"amap_nav_url":"https://uri.amap.com/navigation?to=110.2818%2C18.6712%2C%E7%9F%B3%E6%A2%85%E6%B9%BE%E5%87%A4%E5%87%B0%E4%B9%9D%E9%87%8C%E4%B9%A6%E5%B1%8B%EF%BC%88%E9%9B%A8%E5%A4%A9%E5%AE%A4%E5%86%85%E5%A4%87%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"parking":[{"id":"bali-village","point_ids":[113],"days":[9],"day":"Day 9","spot":"兴隆巴厘村（顺路可选）","park":"兴隆巴厘村景区停车场（选点确认）","city":"万宁","addr":"万宁市兴隆华侨农场工业大道合口旅游区1号景区入口外","fee":"现行收费待确认，以现场公示为准（攻略曾提及约¥5/次）","status":"景区高德点位可查；车行入口待选点确认","tip":"距兴隆镇老爸茶和热带植物园仅约5分钟车程，按高德确认景区入口停车场停放。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B076A0030S"}],"checked":"2026-12-12","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E5%B7%B4%E5%8E%98%E6%9D%91%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%87%E5%AE%81&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"停车场地图点位可查","id":"xinglong","point_ids":[69],"days":[9],"spot":"兴隆热带植物园","park":"兴隆热带植物园停车场","city":"万宁","addr":"万宁市兴隆镇兴隆热带植物园入口停车区","lat":18.732825,"lng":110.199322,"tip":"导航到停车场而不是植物园内部；未查到长期免费停车承诺，勿把免费咖啡品尝当成停车免费。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B076A0LQI8"}],"checked":"2026-12-09","day":"Day 9","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=110.199322%2C18.732825%2C%E5%85%B4%E9%9A%86%E7%83%AD%E5%B8%A6%E6%A4%8D%E7%89%A9%E5%9B%AD%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"},{"fee":"公告转述：20分钟内免费；首小时¥10，其后¥5/小时，24小时封顶¥80","status":"2026-11-20起调价报道，仍须核对现场价","id":"shimei","point_ids":[70,71,72],"days":[8,9,10],"spot":"石梅湾海滩 / 凤凰九里书屋 / 九里商业街","park":"石梅湾文化海湾停车场","city":"万宁","addr":"万宁市石梅湾旅游度假区滨海路文化海湾停车场","tip":"不是原来的“¥5～10/次”。商业街和海边书屋不一定靠同一入口，按实际步行导航选车位，不承诺步行3分钟。","sources":[{"label":"2026年10月停车调价公告转述","url":"https://feng.ifeng.com/c/8xTnlMfGngl"},{"label":"海南旅文厅文化海湾开放报道","url":"https://lwt.hainan.gov.cn/ywdt/sxkx/202606/t20260627_4100576.html"}],"checked":"2026-12-09","day":"Day 8 / Day 9 / Day 10","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E7%9F%B3%E6%A2%85%E6%B9%BE%E6%96%87%E5%8C%96%E6%B5%B7%E6%B9%BE%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%87%E5%AE%81&callnative=1"}]},{"day":10,"date":"1月11日 周一","city":"石梅湾 · 机动","hotelDay":8,"route":"万宁石梅湾原酒店 · 全天机动休整（不换住处、避开周一闭馆）","drive":"无固定车程，可全天不开车；周边短途均在 15～25 分钟内","focus":"南线黄金休整日：不赶路不换酒店，在暖和的石梅湾彻底充电","skip":"全天所有活动均可选，纯躺平洗衣就是最好安排","morning":"全线第 10 天深度回血日：不订门票或固定时段，睡到自然醒，在石梅湾海滩晒太阳、凤凰九里书屋喝茶看海，集中洗一次衣服。","afternoon":"默认回房午休。若全家精力充沛想出门，可按兴趣轻装补逛一处：神州半岛灯塔 / 桥海牧场（20分钟）、再去兴隆喝老爸茶，或若前面错过了海岛且今日无风，向南 20 分钟补游分界洲岛。","sunset":"石梅湾 · 海边散步看晚霞，在九里商业街吃后安粉或家常菜","meals":"午：石梅湾九里简餐或酒店附近 ｜ 晚：九里商业街家常菜 / 后安粉","stay":"石梅湾原酒店（连住第 3 晚，次日退房北上）","bring":"本日已含在 15 天里；若最终火车票是 1 月 15 日（14 天），直接取消本日、石梅湾改住 2 晚即可，不影响海口段安排。","rain":"下雨或风大就在酒店休息、去凤凰九里书屋室内看海听雨，全天不出车。","spots":[{"day":8,"type":"景点","name":"石梅湾海滩（清晨看日出）","addr":"万宁市礼纪镇石梅湾","lat":18.670349,"lng":110.266305,"note":"石梅湾连住两晚，下午可从住处散步看海；清晨有精神再看日出。","id":70,"amap_nav_url":"https://uri.amap.com/navigation?to=110.266305%2C18.670349%2C%E7%9F%B3%E6%A2%85%E6%B9%BE%E6%B5%B7%E6%BB%A9%EF%BC%88%E6%B8%85%E6%99%A8%E7%9C%8B%E6%97%A5%E5%87%BA%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"foods":[{"day":8,"type":"美食小吃","name":"石梅湾九里商业街（海南家常菜/后安粉）","addr":"万宁市礼纪镇华润石梅湾九里商业街","lat":18.6736,"lng":110.2898,"note":"周边停车方便，有后安粉（万宁特色，胡椒猪骨汤米粉，暖胃不辣）、清补凉及家常炒菜","id":71,"amap_nav_url":"https://uri.amap.com/navigation?to=110.2898%2C18.6736%2C%E7%9F%B3%E6%A2%85%E6%B9%BE%E4%B9%9D%E9%87%8C%E5%95%86%E4%B8%9A%E8%A1%97%EF%BC%88%E6%B5%B7%E5%8D%97%E5%AE%B6%E5%B8%B8%E8%8F%9C%2F%E5%90%8E%E5%AE%89%E7%B2%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"supplies":[],"rainSpots":[{"day":8,"type":"雨天室内","name":"石梅湾凤凰九里书屋（雨天室内备选）","addr":"万宁市礼纪镇石梅湾海边","lat":18.6712,"lng":110.2818,"note":"海南最美海边书屋，下雨天带老人在室内喝茶看书听海浪非常惬意","id":72,"amap_nav_url":"https://uri.amap.com/navigation?to=110.2818%2C18.6712%2C%E7%9F%B3%E6%A2%85%E6%B9%BE%E5%87%A4%E5%87%B0%E4%B9%9D%E9%87%8C%E4%B9%A6%E5%B1%8B%EF%BC%88%E9%9B%A8%E5%A4%A9%E5%AE%A4%E5%86%85%E5%A4%87%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"parking":[{"fee":"公告转述：20分钟内免费；首小时¥10，其后¥5/小时，24小时封顶¥80","status":"2026-11-20起调价报道，仍须核对现场价","id":"shimei","point_ids":[70,71,72],"days":[8,9,10],"spot":"石梅湾海滩 / 凤凰九里书屋 / 九里商业街","park":"石梅湾文化海湾停车场","city":"万宁","addr":"万宁市石梅湾旅游度假区滨海路文化海湾停车场","tip":"不是原来的“¥5～10/次”。商业街和海边书屋不一定靠同一入口，按实际步行导航选车位，不承诺步行3分钟。","sources":[{"label":"2026年10月停车调价公告转述","url":"https://feng.ifeng.com/c/8xTnlMfGngl"},{"label":"海南旅文厅文化海湾开放报道","url":"https://lwt.hainan.gov.cn/ywdt/sxkx/202606/t20260627_4100576.html"}],"checked":"2026-12-09","day":"Day 8 / Day 9 / Day 10","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E7%9F%B3%E6%A2%85%E6%B9%BE%E6%96%87%E5%8C%96%E6%B5%B7%E6%B9%BE%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%87%E5%AE%81&callnative=1"}]},{"day":11,"date":"1月12日 周二","city":"石梅湾 · 博鳌","hotelDay":11,"route":"石梅湾 → 留客村蔡家宅 → 琼海博鳌","drive":"石梅湾→博鳌约 1 小时 15 分 (85km)","focus":"留客村蔡家宅（侨乡老宅）+ 琼海博鳌镇海边慢逛","skip":"桥海牧场、神州半岛灯塔、玉带滩（累了全部跳过）","morning":"石梅湾退房北上，直接到博鳌约1小时15分钟。天气好可在桥海牧场、神州半岛灯塔中选一处，停车步行另算；累了两处都跳过。","afternoon":"进博鳌前顺路逛万泉河畔【蔡家宅（留客村）】（距博鳌镇15分钟，海南侨乡第一宅，清幽逛45分钟）；随后慢游【博鳌镇】、海的故事或永久会址外围，吃琼海杂粮小吃。玉带滩不作固定安排。","sunset":"东海岸 · 博鳌海滨晚风散步","meals":"午：博鳌镇海滨路家常菜 ｜ 晚：博鳌老街琼海杂粮（鸡屎藤粑仔、芒果肠粉、清补凉）。","stay":"琼海博鳌镇（1/12～1/13，住 1 晚）","bring":"博鳌镇餐饮集中，无需特意自带正餐。","rain":"博鳌镇老爸茶店或海的故事室内坐着看海听雨。","spots":[{"id":114,"day":11,"type":"备选","name":"万宁桥海牧场（顺路田园可选）","addr":"万宁市礼纪镇桥海村","lat":18.676012,"lng":110.329179,"note":"退房北上博鳌时可与神州半岛灯塔择一短停。田园草甸雨后泥泞，直接跳过。","amap_nav_url":"https://uri.amap.com/search?keyword=%E6%A1%A5%E6%B5%B7%E7%89%A7%E5%9C%BA&city=%E4%B8%87%E5%AE%81&callnative=1"},{"id":115,"day":11,"type":"备选","name":"神州半岛灯塔（顺路备选）","addr":"万宁市东澳镇神州半岛旅游度假区","lat":18.67372,"lng":110.350942,"note":"地图标记和驾车导航指向度假区停车场，不是塔下。到场还要接驳或步行，老人可在海滩远观；与桥海牧场择一即可。","amap_nav_url":"https://uri.amap.com/navigation?to=110.350942%2C18.67372%2C%E7%A5%9E%E5%B7%9E%E5%8D%8A%E5%B2%9B%E6%97%85%E6%B8%B8%E5%BA%A6%E5%81%87%E5%8C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"},{"id":116,"day":11,"type":"景点","name":"蔡家宅（留客村·海南侨乡第一宅）","addr":"琼海市博鳌镇留客村8号","lat":19.132118,"lng":110.535082,"note":"石梅湾去博鳌顺路拐入，距博鳌镇约15分钟；1934年南洋华侨合院大宅（国保单位），清幽平缓逛45分钟，免预约，门票以村口当日公示为准","amap_nav_url":"https://uri.amap.com/search?keyword=%E8%94%A1%E5%AE%B6%E5%AE%85&city=%E7%90%BC%E6%B5%B7&callnative=1"},{"day":11,"type":"景点","name":"琼海博鳌镇（含论坛会址外围）","addr":"琼海市博鳌镇","lat":19.162072,"lng":110.585814,"note":"下午游博鳌镇、论坛会址外围或海边；玉带滩需乘船不作固定安排","id":78,"amap_nav_url":"https://uri.amap.com/navigation?to=110.585814%2C19.162072%2C%E7%90%BC%E6%B5%B7%E5%8D%9A%E9%B3%8C%E9%95%87%EF%BC%88%E5%90%AB%E8%AE%BA%E5%9D%9B%E4%BC%9A%E5%9D%80%E5%A4%96%E5%9B%B4%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"foods":[{"day":11,"type":"美食小吃","name":"博鳌老街/海滨路小吃（琼海杂粮/清补凉）","addr":"琼海市博鳌镇海滨路一带","lat":19.1639,"lng":110.59,"note":"琼海是海南杂粮小吃之乡：推荐鸡屎藤粑仔、芒果肠粉、草寮咖啡/老爸茶、椰奶清补凉","id":79,"amap_nav_url":"https://uri.amap.com/navigation?to=110.59%2C19.1639%2C%E5%8D%9A%E9%B3%8C%E8%80%81%E8%A1%97%2F%E6%B5%B7%E6%BB%A8%E8%B7%AF%E5%B0%8F%E5%90%83%EF%BC%88%E7%90%BC%E6%B5%B7%E6%9D%82%E7%B2%AE%2F%E6%B8%85%E8%A1%A5%E5%87%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"supplies":[],"rainSpots":[],"parking":[{"id":"qiaohai-ranch","point_ids":[114],"days":[11],"day":"Day 11","spot":"桥海牧场（顺路可选）","park":"桥海村 / 桥海牧场村口停车点（选点确认）","city":"万宁","addr":"万宁市礼纪镇桥海村牧场入口外","fee":"现行收费待确认，以现场公示为准","status":"村道较窄，入口 / 车位以现场引导为准","tip":"距石梅湾仅约10～15分钟车程；停在村口规范停车区后步行进草甸，勿占窄村道，雨后泥泞直接跳过。","sources":[{"label":"高德同村点位参考","url":"https://www.amap.com/place/B0K2ACWX57"}],"checked":"2026-12-12","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E6%A1%A5%E6%B5%B7%E7%89%A7%E5%9C%BA%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%87%E5%AE%81&callnative=1"},{"id":"shenzhou-lighthouse","point_ids":[115],"days":[11],"day":"Day 11","spot":"神州半岛灯塔（顺路备选）","park":"神州半岛旅游度假区停车场","city":"万宁","addr":"万宁市东澳镇神州半岛旅游度假区内西侧（北侧另有风豪大桥停车场）","lat":18.67372,"lng":110.350942,"fee":"现行收费待确认，以现场公示为准","status":"停车场地图点位可查","tip":"车停度假区正规停车场后，老人建议乘景区观光车或在海滩远观灯塔，不强求徒步走完长海堤。","sources":[{"label":"高德地点资料(西侧)","url":"https://www.amap.com/place/B0H22HIYJL"},{"label":"高德地点资料(风豪大桥)","url":"https://www.amap.com/place/B076A0LPW1"}],"checked":"2026-12-12","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=110.350942%2C18.67372%2C%E7%A5%9E%E5%B7%9E%E5%8D%8A%E5%B2%9B%E6%97%85%E6%B8%B8%E5%BA%A6%E5%81%87%E5%8C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"},{"id":"cai-mansion","point_ids":[116],"days":[11],"day":"Day 11","spot":"蔡家宅（留客村，顺路）","park":"留客村 / 蔡家宅村口停车场（选点确认）","city":"琼海","addr":"琼海市博鳌镇留客村8号八方留客村口停车区","fee":"现行收费待确认，以现场公示为准（曾有约¥10/次或限时免费反馈）","status":"宅址高德点位可查；车行入口待选点确认","tip":"万宁去博鳌顺路拐入，距博鳌镇约15分钟；车停村口后步行或乘电瓶车进蔡家宅，勿驶入村内窄巷。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B07660LNGZ"}],"checked":"2026-12-12","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E8%94%A1%E5%AE%B6%E5%AE%85%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E7%90%BC%E6%B5%B7&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"停车场地图点位可查","id":"boao-town","point_ids":[78,79],"days":[11],"spot":"博鳌镇 / 海的故事","park":"海的故事地上停车场","city":"琼海","addr":"琼海市博鳌镇听海路与玉带路交叉口南40米","lat":19.164015,"lng":110.591417,"tip":"适合海边和镇区慢逛；这是镇内停车点，不是东屿岛永久会址停车场。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B0FFISG19D"}],"checked":"2026-12-09","day":"Day 11","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=110.591417%2C19.164015%2C%E6%B5%B7%E7%9A%84%E6%95%85%E4%BA%8B%E5%9C%B0%E4%B8%8A%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"停车场地图点位可查","id":"boao-forum","point_ids":[78],"days":[11],"spot":"博鳌永久会址 / 玉带滩乘船（备选）","park":"博鳌亚洲论坛永久会址景区西门停车场","city":"琼海","addr":"琼海市博鳌镇东屿岛迎宾路，永久会址景区西门","lat":19.133135,"lng":110.560928,"alternative":true,"tip":"只有决定去永久会址才导航这里；玉带滩不能直接开车上去，需先向景区确认当天售票和乘船码头，再决定是否买船票。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B0766003RO"}],"checked":"2026-12-09","day":"Day 11","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=110.560928%2C19.133135%2C%E5%8D%9A%E9%B3%8C%E4%BA%9A%E6%B4%B2%E8%AE%BA%E5%9D%9B%E6%B0%B8%E4%B9%85%E4%BC%9A%E5%9D%80%E6%99%AF%E5%8C%BA%E8%A5%BF%E9%97%A8%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}]},{"day":12,"date":"1月13日 周三","city":"潭门 · 文昌","hotelDay":12,"route":"南海博物馆 → 潭门 → 文昌","drive":"博鳌→潭门 15 分 → 文昌 1 小时 10 分","focus":"中国（海南）南海博物馆（周三开馆，全室内电梯）+ 潭门渔港海鲜","skip":"无（午后直接北上文昌入住休整）","morning":"上午参观【中国（海南）南海博物馆】（1月13日周三，通常开放；以馆方公告为准，提前预约；全室内有电梯，参观2～3小时）。","afternoon":"中午到【潭门渔港】吃海鲜粥和清蒸鱼；午后开车约 1 小时 10 分前往文昌市区入住，顺路可在文昌旺佳旺超市补给。","sunset":"南海博物馆室内恒温 · 傍晚抵文昌","meals":"午：潭门渔港明码标价海鲜粥/清蒸鱼 ｜ 晚：文昌市区家常菜或老爸茶。","stay":"文昌市区（1/13～1/14，住 1 晚）","bring":"博物馆内禁止饮食，水杯放包里即可。","rain":"当天核心就是全室内恒温博物馆，几乎完全不受下雨影响。","spots":[{"day":12,"type":"景点","name":"中国（海南）南海博物馆（全室内恒温）","addr":"琼海市潭门镇博物馆路1号","lat":19.227697,"lng":110.606434,"note":"1月13日周三参观，通常避开周一闭馆；提前确认馆方开放时间和预约，室内有电梯。","id":84,"amap_nav_url":"https://uri.amap.com/navigation?to=110.606434%2C19.227697%2C%E4%B8%AD%E5%9B%BD%EF%BC%88%E6%B5%B7%E5%8D%97%EF%BC%89%E5%8D%97%E6%B5%B7%E5%8D%9A%E7%89%A9%E9%A6%86%EF%BC%88%E5%85%A8%E5%AE%A4%E5%86%85%E6%81%92%E6%B8%A9%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"foods":[{"day":12,"type":"美食小吃","name":"潭门镇渔港海鲜家常菜","addr":"琼海市潭门镇富港街/中心渔港一带","lat":19.24169,"lng":110.61694,"note":"逛完南海博物馆开车5分钟即达，推荐海鲜粥、清蒸石斑/白灼虾，明码标价适合午餐","id":85,"amap_nav_url":"https://uri.amap.com/navigation?to=110.61694%2C19.24169%2C%E6%BD%AD%E9%97%A8%E9%95%87%E6%B8%94%E6%B8%AF%E6%B5%B7%E9%B2%9C%E5%AE%B6%E5%B8%B8%E8%8F%9C&mode=car&coordinate=gaode&callnative=1"}],"supplies":[{"day":12,"type":"超市补给","name":"文昌旺佳旺超市（文城镇）","addr":"文昌市文城镇文建路一带","lat":19.6115,"lng":110.7565,"note":"海南本土大型连锁超市，好停车、明码标价，适合后半程补给","id":86,"amap_nav_url":"https://uri.amap.com/navigation?to=110.7565%2C19.6115%2C%E6%96%87%E6%98%8C%E6%97%BA%E4%BD%B3%E6%97%BA%E8%B6%85%E5%B8%82%EF%BC%88%E6%96%87%E5%9F%8E%E9%95%87%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"rainSpots":[],"parking":[{"fee":"游客资料称免费；官网仅确认北区可停车，未明示长期免收费","status":"免费线索，出发前向馆方确认","id":"south-sea","point_ids":[84],"days":[12],"spot":"中国（海南）南海博物馆","park":"中国（海南）南海博物馆北区停车场","city":"琼海","addr":"琼海市潭门镇博物馆路1号，博物馆北区车辆停泊处","tip":"先确认北区入口和当日停车规则；咨询0898-62605666。免费入馆与免费停车分开核对。","sources":[{"label":"博物馆官网其它服务","url":"http://www.nanhaimuseum.org/qtfw"},{"label":"2026年游客停车资料","url":"https://post.smzdm.com/p/aggm76m6/"}],"checked":"2026-12-09","day":"Day 12","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E4%B8%AD%E5%9B%BD%EF%BC%88%E6%B5%B7%E5%8D%97%EF%BC%89%E5%8D%97%E6%B5%B7%E5%8D%9A%E7%89%A9%E9%A6%86%E5%8C%97%E5%8C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E7%90%BC%E6%B5%B7&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"渔港位置已查；停车场入口未核实","id":"tanmen","point_ids":[85],"days":[12],"spot":"潭门渔港（午餐 / 看港）","park":"潭门中心渔港周边停车场（选点确认）","city":"琼海","addr":"琼海市潭门镇富港街96号正对面中心渔港周边","tip":"链接按渔港位置查周边停车场，不直接导航进作业码头。用餐前也可向所选餐馆确认自有车位。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B07660LN7D"}],"checked":"2026-12-09","day":"Day 12","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E6%BD%AD%E9%97%A8%E4%B8%AD%E5%BF%83%E6%B8%94%E6%B8%AF%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E7%90%BC%E6%B5%B7&callnative=1","search_keyword":"潭门中心渔港 停车场"}]},{"day":13,"date":"1月14日 周四","city":"文昌 · 海口","hotelDay":13,"route":"文昌孔庙 & 文南老街 → (龙楼备选) → 海口云洞日落","drive":"文昌→海口约 1 小时 15 分 (75km)","focus":"文昌孔庙 + 文南老街（白切文昌鸡）与傍晚海口云洞日落","skip":"东郊椰林、文昌航天科普中心（时间紧直接略过）","morning":"停文南老街西北侧停车场，步行3～5分钟无缝连逛【文昌孔庙】（海南第一庙，约45分钟）与【文南老街】（廊檐挡雨、老爸茶），午饭吃正宗白切文昌鸡；时间足可过清澜大桥二选一顺路看【东郊椰林】或全室内的【文昌航天科普中心】。","afternoon":"午后开车前往海口办理入住；可在【海口大润发/旺佳旺】做第 3 次补给并顺便买手信。","sunset":"18:05 海口云洞图书馆 / 世纪公园日落","meals":"午：文南老街老爸茶 + 白切文昌鸡 ｜ 晚：海口市区/骑楼周边家常菜。","stay":"海口骑楼老街 / 市中心（1/14～1/16，连住 2 晚）","bring":"看云洞日落前如老人易饿，车上先吃点面包或水果垫一下。","rain":"文南老街有骑楼廊檐不怕小雨；若去龙楼优先选全室内的文昌航天科普中心；海口下雨取消海边日落，酒店周边用餐。","spots":[{"id":117,"day":13,"type":"景点","name":"文昌孔庙（海南第一庙）","addr":"文昌市文城镇文东里20号","lat":19.617297,"lng":110.753529,"note":"距文南老街仅250米，停一次车即可步行3-5分钟无缝连逛！全国唯一不开南大门的古孔庙，平缓清幽逛45分钟，现场/OTA购票免预约","amap_nav_url":"https://uri.amap.com/navigation?to=110.753529%2C19.617297%2C%E6%96%87%E6%98%8C%E5%AD%94%E5%BA%99&mode=car&coordinate=gaode&callnative=1"},{"day":13,"type":"景点","name":"文南老街（骑楼廊檐挡雨）","addr":"文昌市文城镇文南街","lat":19.615215,"lng":110.752752,"note":"南洋骑楼老街，与文昌孔庙仅距250米，停一次车即可步行连逛；廊檐遮阳挡雨，适合上午慢走喝老爸茶","id":91,"amap_nav_url":"https://uri.amap.com/navigation?to=110.752752%2C19.615215%2C%E6%96%87%E5%8D%97%E8%80%81%E8%A1%97%EF%BC%88%E9%AA%91%E6%A5%BC%E5%BB%8A%E6%AA%90%E6%8C%A1%E9%9B%A8%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":13,"type":"景点","name":"海口云洞图书馆/世纪公园（海口最美日落）","addr":"海口市龙华区世纪广场路1号","lat":20.0448,"lng":110.3125,"note":"约18:05看海口最美海边日落和世纪大桥亮灯，全程平地步道无台阶，非常适合老人散步","id":92,"amap_nav_url":"https://uri.amap.com/navigation?to=110.3125%2C20.0448%2C%E6%B5%B7%E5%8F%A3%E4%BA%91%E6%B4%9E%E5%9B%BE%E4%B9%A6%E9%A6%86%2F%E4%B8%96%E7%BA%AA%E5%85%AC%E5%9B%AD%EF%BC%88+%E6%B5%B7%E5%8F%A3%E6%9C%80%E7%BE%8E%E6%97%A5%E8%90%BD%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"day":13,"type":"备选","name":"东郊椰林","addr":"文昌市东郊镇椰林湾路33号","lat":19.530677,"lng":110.864306,"note":"晴天可选短途海边椰林游览","id":93,"amap_nav_url":"https://uri.amap.com/navigation?to=110.864306%2C19.530677%2C%E4%B8%9C%E9%83%8A%E6%A4%B0%E6%9E%97&mode=car&coordinate=gaode&callnative=1"},{"id":118,"day":13,"type":"备选","name":"文昌航天科普中心（龙楼备选）","addr":"文昌市龙楼镇航天大道东侧","lat":19.650802,"lng":110.943026,"note":"与东郊椰林同在龙楼片区，全室内空调展馆（火箭残骸与1:1空间站展品），无需预约随买随进，70岁以上凭身份证免票（以现场为准）","amap_nav_url":"https://uri.amap.com/navigation?to=110.943026%2C19.650802%2C%E6%96%87%E6%98%8C%E8%88%AA%E5%A4%A9%E7%A7%91%E6%99%AE%E4%B8%AD%E5%BF%83&mode=car&coordinate=gaode&callnative=1"}],"foods":[{"day":13,"type":"美食小吃","name":"文南老街老爸茶 & 正宗白切文昌鸡","addr":"文昌市文城镇文南街/文建路一带","lat":19.614,"lng":110.7535,"note":"上午逛老街喝老爸茶（旺溪中西茶店等），午饭吃正宗白切文昌鸡配鸡油饭（肉质软嫩清淡）","id":94,"amap_nav_url":"https://uri.amap.com/navigation?to=110.7535%2C19.614%2C%E6%96%87%E5%8D%97%E8%80%81%E8%A1%97%E8%80%81%E7%88%B8%E8%8C%B6+%26+%E6%AD%A3%E5%AE%97%E7%99%BD%E5%88%87%E6%96%87%E6%98%8C%E9%B8%A1&mode=car&coordinate=gaode&callnative=1"}],"supplies":[{"day":13,"type":"超市补给","name":"【主力补给3】海口大润发（国兴店）/ 旺佳旺超市","addr":"海口市琼山区国兴大道与龙华区","lat":20.0172,"lng":110.3585,"note":"返程前最后大补给：一站买齐椰子糖、椰子粉、兴隆咖啡、白胡椒粉等海南手信，比景区便宜且正规","id":95,"amap_nav_url":"https://uri.amap.com/navigation?to=110.3585%2C20.0172%2C%E3%80%90%E4%B8%BB%E5%8A%9B%E8%A1%A5%E7%BB%993%E3%80%91%E6%B5%B7%E5%8F%A3%E5%A4%A7%E6%B6%A6%E5%8F%91%EF%BC%88%E5%9B%BD%E5%85%B4%E5%BA%97%EF%BC%89%2F+%E6%97%BA%E4%BD%B3%E6%97%BA%E8%B6%85%E5%B8%82&mode=car&coordinate=gaode&callnative=1"}],"rainSpots":[],"parking":[{"fee":"现行收费待确认，以现场公示为准","status":"停车场地图点位可查","id":"wennan","point_ids":[91,94,117],"days":[13],"spot":"文南老街 / 文昌孔庙（步行串联）","park":"文南老街西北侧地上停车场","city":"文昌","addr":"文昌市沿江西路与文东里交叉口西北160米","lat":19.615925,"lng":110.752075,"tip":"停一次车即可步行3～5分钟无缝连逛文昌孔庙（文东里20号）与文南老街，无需二次挪车；入场看收费公示。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B0LKBXVNXD"},{"label":"文昌孔庙资料","url":"https://ditu.amap.com/place/B07650044O"}],"checked":"2026-12-09","day":"Day 13","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=110.752075%2C19.615925%2C%E6%96%87%E5%8D%97%E8%80%81%E8%A1%97%E8%A5%BF%E5%8C%97%E4%BE%A7%E5%9C%B0%E4%B8%8A%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"需在高德选点核对车行入口","id":"century","point_ids":[92],"days":[13],"spot":"云洞图书馆 / 世纪公园","park":"世纪公园1号停车场","city":"海口","addr":"海口市龙华区世纪公园南侧，世纪公园路附近","tip":"在高德确认1号停车场车行入口；停好再按步行路线到云洞。华彩海口湾在桥另一侧，不能当作步行5分钟的同址备选。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B03820OYFW"}],"checked":"2026-12-09","day":"Day 13","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E4%B8%96%E7%BA%AA%E5%85%AC%E5%9B%AD1%E5%8F%B7%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%B5%B7%E5%8F%A3&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"酒店有停车设施；非住客接待 / 入口待确认","id":"coconut-grove","point_ids":[93],"days":[13],"spot":"东郊椰林（备选）","park":"东郊椰林百莱玛度假村停车场","city":"文昌","addr":"文昌市东郊镇椰林湾路东郊椰林风景区内，百莱玛度假村","tip":"先询问是否接待非住客及收费，不把酒店停车当免费公共停车；若不接待则使用所订酒店或现场明确开放的正规车位，不占村道。","sources":[{"label":"同址住宿停车设施资料","url":"https://hotels.ctrip.com/hotels/108702995.html"}],"checked":"2026-12-09","day":"Day 13","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E4%B8%9C%E9%83%8A%E6%A4%B0%E6%9E%97%E7%99%BE%E8%8E%B1%E7%8E%9B%E5%BA%A6%E5%81%87%E6%9D%91%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%96%87%E6%98%8C&callnative=1"},{"id":"wenchang-space","point_ids":[118],"days":[13],"day":"Day 13","spot":"文昌航天科普中心（龙楼备选）","park":"文昌航天科普中心停车场（选点确认）","city":"文昌","addr":"文昌市龙楼镇航天大道东侧游客到访中心外","fee":"现行收费待确认，以现场公示为准（多篇游记提及配免费大型停车场，仍以到场公示为准）","status":"场馆高德点位可查；车行入口待选点确认","tip":"与东郊椰林/铜鼓岭同在龙楼片区，按高德确认游客到访中心车行入口；勿混淆文昌市区的“文昌市航天科普馆”。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B0FFHOJHZ9"}],"checked":"2026-12-12","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E6%96%87%E6%98%8C%E8%88%AA%E5%A4%A9%E7%A7%91%E6%99%AE%E4%B8%AD%E5%BF%83%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%96%87%E6%98%8C&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"停车导航资料；车行入口待选点确认","id":"tongguling","point_ids":[],"days":[13],"spot":"铜鼓岭（仅保留备选，不增加必去行程）","park":"海南铜鼓岭景区停车场","city":"文昌","addr":"文昌市龙楼镇S316铜鼓岭景区游客中心停车区","tip":"先在高德确认景区停车场入口，不直接导航山顶；老人不想爬坡就跳过，不改变原路线安排。","sources":[{"label":"停车交通资料（非官方）","url":"https://wenku.baidu.com/view/8d2e8723ba23482fb4daa58da0116c175e0e1e3e.html"}],"checked":"2026-12-09","day":"Day 13","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E6%B5%B7%E5%8D%97%E9%93%9C%E9%BC%93%E5%B2%AD%E6%99%AF%E5%8C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%96%87%E6%98%8C&callnative=1"}]},{"day":14,"date":"1月15日 周五","city":"海口 · 骑楼","hotelDay":13,"route":"海口火山口(或省博+五公祠) → 骑楼老街 & 钟楼","drive":"市区→火山口单程约 35 分钟","focus":"上午二选一（火山口 或 省博+五公祠）+ 下午海口骑楼老街 & 钟楼","skip":"火山口爬台阶量力而行，直接选省博（周五开馆）+ 五公祠更轻松","morning":"晴好腿脚好时游【雷琼海口火山群世界地质公园】（买观光车、台阶量力）；若不想爬台阶或遇小雨，改走同片区（相距5分钟）的【海南省博物馆】（免费预约全室内）+【海口五公祠】（2026年修缮重开，园林平缓）。","afternoon":"回酒店午休，15:30后慢逛【海口骑楼老街】、向北步行3分钟顺路打卡【海口钟楼】与海口湾傍晚灯光，在水巷口吃辣汤饭/老爸茶并买手信。","sunset":"骑楼老街傍晚灯火与小吃","meals":"午：火山口外围农家菜或回市区 ｜ 晚：水巷口辣汤饭（少胡椒）、老爸茶、海南粉、老盐柠檬水。","stay":"继续住海口原酒店（第 2 晚，次日退房返程）","bring":"去火山口建议带水和小零食，园区内正规餐馆少。 若票面为1月15日，今天直接改为机动，不预约、不赶景点。","rain":"取消火山口，上午改去同片区的【海南省博物馆】+小雨可逛【五公祠】；下午骑楼老街有廊檐，小雨也能逛。","spots":[{"day":14,"type":"景点","name":"雷琼海口火山群世界地质公园","addr":"海口市秀英区石山镇风景路89号","lat":19.927625,"lng":110.221197,"note":"晴好时上午游览2-3小时（买观光车，台阶量力而行）；65岁以上老人免首道门票","id":101,"amap_nav_url":"https://uri.amap.com/navigation?to=110.221197%2C19.927625%2C%E9%9B%B7%E7%90%BC%E6%B5%B7%E5%8F%A3%E7%81%AB%E5%B1%B1%E7%BE%A4%E4%B8%96%E7%95%8C%E5%9C%B0%E8%B4%A8%E5%85%AC%E5%9B%AD&mode=car&coordinate=gaode&callnative=1"},{"id":119,"day":14,"type":"备选","name":"海口五公祠（海南第一楼·文化线）","addr":"海口市琼山区海府路169号","lat":20.006694,"lng":110.359761,"note":"距海南省博物馆仅5分钟车程！2026年7月修缮重开，园林平缓纪念苏东坡等五公；散客免预约现场购票（70岁以上免票），适合替代火山口或与省博连逛","amap_nav_url":"https://uri.amap.com/navigation?to=110.359761%2C20.006694%2C%E6%B5%B7%E5%8F%A3%E4%BA%94%E5%85%AC%E7%A5%A0&mode=car&coordinate=gaode&callnative=1"},{"day":14,"type":"景点","name":"海口骑楼老街（骑楼廊檐挡雨）","addr":"海口市龙华区中山路","lat":20.042682,"lng":110.342036,"note":"下午15:30后逛骑楼老街、买手信，向北步行3分钟即达海口钟楼，小雨也能在骑楼廊下逛","id":102,"amap_nav_url":"https://uri.amap.com/navigation?to=110.342036%2C20.042682%2C%E6%B5%B7%E5%8F%A3%E9%AA%91%E6%A5%BC%E8%80%81%E8%A1%97%EF%BC%88%E9%AA%91%E6%A5%BC%E5%BB%8A%E6%AA%90%E6%8C%A1%E9%9B%A8%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":120,"day":14,"type":"景点","name":"海口钟楼（骑楼步行顺路）","addr":"海口市龙华区长堤路（骑楼老街北侧）","lat":20.044102,"lng":110.342121,"note":"与海口骑楼老街隔街相望，逛完老街向北步行约3分钟即可打卡百年红砖报时钟楼与海口湾傍晚灯光，免费免预约，共用老街停车","amap_nav_url":"https://uri.amap.com/navigation?to=110.342121%2C20.044102%2C%E6%B5%B7%E5%8F%A3%E9%92%9F%E6%A5%BC&mode=car&coordinate=gaode&callnative=1"}],"foods":[{"day":14,"type":"美食小吃","name":"骑楼老街/水巷口小吃（辣汤饭/老爸茶/海南粉）","addr":"海口市龙华区水巷口/博爱南路","lat":20.0438,"lng":110.3442,"note":"海口地道小吃集中地：水巷口辣汤饭（胡椒猪杂汤配饭，暖胃）、聚福安/恒兴发老爸茶、老盐柠檬水、海南粉","id":103,"amap_nav_url":"https://uri.amap.com/navigation?to=110.3442%2C20.0438%2C%E9%AA%91%E6%A5%BC%E8%80%81%E8%A1%97%2F%E6%B0%B4%E5%B7%B7%E5%8F%A3%E5%B0%8F%E5%90%83%EF%BC%88%E8%BE%A3%E6%B1%A4%E9%A5%AD%2F%E8%80%81%E7%88%B8%E8%8C%B6%2F%E6%B5%B7%E5%8D%97%E7%B2%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"supplies":[],"rainSpots":[{"day":14,"type":"雨天室内","name":"海南省博物馆（雨天室内首选）","addr":"海口市琼山区国兴大道76号（博物馆官网现列地址）","lat":20.0149,"lng":110.3698,"note":"下雨天替代火山口的绝佳室内去处：免费预约、全室内恒温有电梯，展示海南历史与黎苗文化（周一闭馆，1/15周五正常开）","id":104,"amap_nav_url":"https://uri.amap.com/navigation?to=110.3698%2C20.0149%2C%E6%B5%B7%E5%8D%97%E7%9C%81%E5%8D%9A%E7%89%A9%E9%A6%86%EF%BC%88%E9%9B%A8%E5%A4%A9%E5%AE%A4%E5%86%85%E9%A6%96%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"parking":[{"fee":"现行收费待确认，以现场公示为准","status":"需在高德选点核对车行入口","id":"volcano","point_ids":[101],"days":[14],"spot":"雷琼海口火山群世界地质公园","park":"雷琼世界地质公园（海口园区）售票处地上停车场","city":"海口","addr":"海口市秀英区石山镇风景路89号，园区售票处外","tip":"在高德核对停车场车行入口；景区内石阶较多，停车后先评估老人体力，雨天改去海南省博物馆。","sources":[{"label":"园区周边停车位置资料","url":"https://www.modiauto.com.cn/parking/h63571.html"}],"checked":"2026-12-09","day":"Day 14","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E9%9B%B7%E7%90%BC%E4%B8%96%E7%95%8C%E5%9C%B0%E8%B4%A8%E5%85%AC%E5%9B%AD%EF%BC%88%E6%B5%B7%E5%8F%A3%E5%9B%AD%E5%8C%BA%EF%BC%89%E5%94%AE%E7%A5%A8%E5%A4%84%E5%9C%B0%E4%B8%8A%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%B5%B7%E5%8F%A3&callnative=1"},{"fee":"现行收费待确认，以现场公示为准","status":"需在高德选点核对车行入口","id":"qilou","point_ids":[102,103,120],"days":[14],"spot":"海口骑楼老街 / 海口钟楼 / 水巷口","park":"友谊商业广场停车场","city":"海口","addr":"海口市龙华区大同路2号友谊商业广场","tip":"先在高德选车库入口，逛骑楼老街后向北步行约3分钟即达海口钟楼；若住附近酒店，留车酒店更轻松。不要开进中山路。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B038202X1S"}],"checked":"2026-12-09","day":"Day 14","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E5%8F%8B%E8%B0%8A%E5%95%86%E4%B8%9A%E5%B9%BF%E5%9C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%B5%B7%E5%8F%A3&callnative=1"},{"fee":"官网明确：免费室外停车场","status":"官网免费停车信息（仍以到场公示为准）","id":"hainan-museum","point_ids":[104],"days":[14],"spot":"海南省博物馆（雨天/文化线）","park":"海南省博物馆室外停车场","city":"海口","addr":"海口市琼山区国兴大道76号，海南省博物馆院内室外停车区","tip":"官网现列76号，旧攻略常写68号；按博物馆停车入口选点，不把地下停车或省图书馆停车混为一谈。","sources":[{"label":"海南省博物馆官网交通服务","url":"https://www.hainanmuseum.org/hnbwgcms/node/627"}],"checked":"2026-12-09","day":"Day 14","nav_label":"高德选点导航","amap_nav_url":"https://uri.amap.com/search?keyword=%E6%B5%B7%E5%8D%97%E7%9C%81%E5%8D%9A%E7%89%A9%E9%A6%86%E5%AE%A4%E5%A4%96%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%B5%B7%E5%8F%A3&callnative=1"},{"id":"wugong-temple","point_ids":[119],"days":[14],"day":"Day 14","spot":"海口五公祠（文化线备选）","park":"海口五公祠地下停车场","city":"海口","addr":"海口市琼山区红城湖路86号","lat":20.006694,"lng":110.359761,"fee":"现行收费待确认，以现场公示为准","status":"停车场地图点位可查","tip":"距海南省博物馆仅约5分钟车程，停好地下车库步行入园；适合不想爬火山口或小雨时与省博连逛。","sources":[{"label":"高德地点资料","url":"https://www.amap.com/place/B0JA6AE4HP"}],"checked":"2026-12-12","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=110.359761%2C20.006694%2C%E6%B5%B7%E5%8F%A3%E4%BA%94%E5%85%AC%E7%A5%A0%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}]},{"day":15,"date":"1月16日 周六","city":"海口 → 广州会合","hotelDay":15,"route":"火车组：海口站还车乘车 → 广州白云站；机场组：T3取车 → 白云站附近入住 → 接站","drive":"海口站还车；白云机场至白云站附近预留40～70分钟","focus":"1月16日 HO1869预计17:30抵T3，火车预计21:30抵广州白云站","skip":"不安排连夜赴番禺，先在白云站附近休息","morning":"火车组按票面时间从海口酒店出发；建议发车前至少90分钟到海口站北侧还车点，验车交接后进站。","afternoon":"火车组按车票乘车，途中备好餐食；机场组HO1869预计17:30抵广州白云机场T3，取行李后按订单指引取车验车。","sunset":"机场组取车后到白云站附近酒店入住、吃饭休息。机场至车站附近预留40～70分钟，另算取车及拥堵。","meals":"午：火车组提前准备 ｜ 晚：机场组先在酒店附近用餐；火车组提前用餐。约21:30到广州白云站出站口会合，接站后回酒店。","stay":"广州白云站附近（1/16～1/17，房数按实际人数）","bring":"核对1月16日火车和航班的票面时刻、实时正晚点、租车网点及酒店房数；带身份证与驾驶证。","rain":"出发前看航班和列车正晚点，延误时联系酒店及家人；接站停车以现场指引为准。","spots":[{"day":15,"type":"还车点","name":"神州租车（海口火车站自助点）","addr":"海口市秀英区粤海大道海口火车站北侧停车场","lat":20.028343,"lng":110.16257,"note":"十五天方案计划1月16日在海口站乘火车，日期以票面为准。建议列车发车前至少90分钟抵达站北侧还车点，按订单确认专属车位、验车及钥匙交接；再步行进站、安检候车。不是海口东站，也不是秀英站。","id":105,"amap_nav_url":"https://uri.amap.com/navigation?to=110.16257%2C20.028343%2C%E7%A5%9E%E5%B7%9E%E7%A7%9F%E8%BD%A6%EF%BC%88%E6%B5%B7%E5%8F%A3%E7%81%AB%E8%BD%A6%E7%AB%99%E8%87%AA%E5%8A%A9%E7%82%B9%EF%BC%89&mode=car&coordinate=gaode&callnative=1","tel":"17898971879","source_url":"https://service.zuche.com/city/search.do?enName=haikou","source_label":"神州官网网点查询（2026-12-09）"},{"id":201,"day":15,"type":"机场","name":"广州白云机场T3（HO1869到达）","addr":"广州市白云区机场大道东888号白云机场T3国内到达","lat":23.365748,"lng":113.319912,"note":"HO1869预计17:30抵T3，以机票及航司通知为准。这里是到达航站楼，不是取车网点；按租车订单确认交车地址与接驳。","amap_nav_url":"https://uri.amap.com/navigation?to=113.319912%2C23.365748%2C%E7%99%BD%E4%BA%91%E6%9C%BA%E5%9C%BAT3%E5%9B%BD%E5%86%85%E5%88%B0%E8%BE%BE&mode=car&coordinate=gaode&callnative=1"},{"id":202,"day":15,"type":"景点","name":"广州白云站（接海南4人会合）","addr":"广州市白云区棠棠路广州白云站","lat":23.192446,"lng":113.247888,"note":"预计21:30到站，以车票日期、车次及实时正晚点为准。先停社会车辆停车场，到出站口会合；接人后回白云站附近酒店休息。","amap_nav_url":"https://uri.amap.com/navigation?to=113.247888%2C23.192446%2C%E5%B9%BF%E5%B7%9E%E7%99%BD%E4%BA%91%E7%AB%99%EF%BC%88%E6%8E%A5%E6%B5%B7%E5%8D%974%E4%BA%BA%E4%BC%9A%E5%90%88%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"foods":[],"supplies":[],"rainSpots":[],"parking":[{"id":"gba-baiyun-airport","point_ids":[245],"days":[15,24],"day":"Day 15 / Day 24","spot":"广州白云国际机场取还车","park":"机场租车取还网点（以订单为准）","city":"广州","addr":"广州白云机场附近；具体网点及接驳方式以租车订单为准","fee":"租车公司专用车位按订单规则结算","status":"按神州/一嗨订单指引","tip":"T3 是到达航站楼，不等于取车网点。确认接驳、7座行李空间、取还地点及费用；实际还车网点以订单为准。","sources":[{"label":"出行前以高德/百度实景入口核实","url":"https://www.amap.com/"}],"checked":"2026-12-16","nav_label":"搜索租车网点","amap_nav_url":"https://uri.amap.com/search?keyword=%E7%99%BD%E4%BA%91%E6%9C%BA%E5%9C%BA%E7%A7%9F%E8%BD%A6&city=%E5%B9%BF%E5%B7%9E&callnative=1"},{"id":"gba-baiyun-station","point_ids":[202],"days":[15],"day":"Day 15","spot":"广州白云站接站","park":"广州白云站地下社会停车场","city":"广州","addr":"广州市白云区棠棠路广州白云站P1/P2社会车辆停车场","fee":"按现场公示计费，免费时段待核实","status":"临停接人","tip":"按实际到站时间停车后到出站口会合，分享停车场名称、楼层及车位；接人后回白云站附近酒店休息。","sources":[{"label":"出行前以高德/百度实景入口核实","url":"https://www.amap.com/"}],"checked":"2026-12-16","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=113.247888%2C23.192446%2C%E5%B9%BF%E5%B7%9E%E7%99%BD%E4%BA%91%E7%AB%99%E5%9C%B0%E4%B8%8B%E7%A4%BE%E4%BC%9A%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1","lat":23.192446,"lng":113.247888}]},{"day":16,"date":"1月17日 周日","city":"番禺 · 顺德","hotelDay":16,"route":"白云站附近出发 → 番禺万博午饭会友 → 陈村花卉世界 → 住顺德大良吃顺德菜","stay":"佛山顺德大良（清晖园片区，1/17～1/18 住1晚，6人3间房）","drive":"白云站→番禺万博约45分→陈村花市25分→顺德大良20分","morning":"白云站附近酒店自然醒退房，驾车前往【番禺万博 / 四海城】与番禺老友共进午餐叙旧（若最终改约晚餐，可临时改住万博一晚，次日再进顺德）。","afternoon":"午饭后开车约 25 分钟，顺路逛顺德【陈村花卉世界】（园区免费并配免费观光车 14:30–16:30，农历腊月初十年桔蝴蝶兰正盛，轻松赏花约 1 小时）→ 再开 20 分钟入住【顺德大良】清晖园旁酒店午休；若 16:00 前到达且精力足，可步行逛【清晖园】（16:30 停入，也可留到明早 09:00）。","sunset":"大良华盖路 / 金榜街慢步，享受正宗顺德晚餐与甜品","meals":"早：白云站附近 ｜ 午：番禺万博四海城粤菜会友 ｜ 晚：顺德大良毋米粥火锅、桑拿鸡鱼、双皮奶与金榜牛乳","bring":"与番禺朋友提前确认午饭时间；订大良酒店核实7座MPV免费停车与车库限高。","rain":"会友与顺德美食均在室内；遇雨跳过陈村花海，直接入住大良酒店休息吃大餐。","focus":"番禺午饭会友 + 顺路陈村腊月花海 + 住进「世界美食之都」顺德大良慢吃一晚","skip":"陈村花卉世界与当天下午逛清晖园均可视老人体力灵活取舍，优先保证午休","spots":[{"id":251,"day":16,"type":"景点","name":"顺德陈村花卉世界（腊月年花花海）","addr":"佛山市顺德区陈村镇牡丹路28号","lat":22.973478,"lng":113.161237,"note":"番禺→顺德大良必经顺路点！园区免费开放且配免费观光车（9:30–11:30、14:30–16:30，每30分钟一班）；1月中旬正值腊月年桔与蝴蝶兰备货旺季，平地赏花拍照轻松不累。","amap_nav_url":"https://uri.amap.com/navigation?to=113.161237%2C22.973478%2C%E9%A1%BA%E5%BE%B7%E9%99%88%E6%9D%91%E8%8A%B1%E5%8D%89%E4%B8%96%E7%95%8C&mode=car&coordinate=gaode&callnative=1"},{"id":206,"day":16,"type":"景点","name":"顺德清晖园 & 华盖路步行街","addr":"佛山市顺德区大良街道清晖路23号","lat":22.835585,"lng":113.255134,"note":"岭南四大名园之首，平缓精致！每天09:00–17:30开放（16:30停入，周一不闭馆）；可1/17下午入住大良后或1/18上午09:00顺路逛1小时，出园步行即到华盖路与金榜街吃双皮奶。","amap_nav_url":"https://uri.amap.com/navigation?to=113.255134%2C22.835585%2C%E9%A1%BA%E5%BE%B7%E6%B8%85%E6%99%96%E5%9B%AD&mode=car&coordinate=gaode&callnative=1"}],"foods":[{"id":203,"day":16,"type":"美食小吃","name":"番禺万博商圈 / 四海城（午饭会友）","addr":"广州市番禺区汉溪大道东四海城 / 万博中心","lat":23.004675,"lng":113.347708,"note":"番禺繁华商圈，老牌粤菜、滋粥楼及茶楼林立且好停车，适合安排1/17午饭与番禺老友聚餐叙旧（如最终改约晚饭可临时改住万博）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.347708%2C23.004675%2C%E7%95%AA%E7%A6%BA%E4%B8%87%E5%8D%9A%E5%95%86%E5%9C%88%E5%9B%9B%E6%B5%B7%E5%9F%8E&mode=car&coordinate=gaode&callnative=1"},{"id":207,"day":16,"type":"美食小吃","name":"顺德大良美食片区（毋米粥 / 桑拿鸡鱼 / 双皮奶）","addr":"佛山市顺德区大良街道清晖路 / 华盖路 / 金榜街周边","lat":22.833697,"lng":113.257305,"note":"住进世界美食之都！晚餐从容品尝清淡鲜嫩的毋米粥火锅、桑拿无骨鱼/桑拿鸡、陈村粉，饭后步行到华盖路/金榜街吃仁信/民信双皮奶与金榜牛乳，三位老人和孩子都会爱吃。","amap_nav_url":"https://uri.amap.com/navigation?to=113.257305%2C22.833697%2C%E9%A1%BA%E5%BE%B7%E5%A4%A7%E8%89%AF%E6%B8%85%E6%99%96%E8%B7%AF%E7%BE%8E%E9%A3%9F%E7%89%87%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"}],"supplies":[],"rainSpots":[],"parking":[{"id":"gba-wanbo","point_ids":[203],"days":[16],"day":"Day 16","spot":"番禺万博商圈 / 四海城（午饭会友）","park":"四海城 / 万博中心地下停车场","city":"广州","addr":"广州市番禺区汉溪大道东四海城及万博商务区地下车库","fee":"按商圈公示计费，餐厅消费多有停车减免","status":"出发前核实车库限高","tip":"确认7座MPV车库限高，停近电梯区方便长辈上下楼与老友午饭聚餐。","sources":[{"label":"出行前以高德/百度实景入口核实","url":"https://www.amap.com/"}],"checked":"2026-12-27","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=113.347708%2C23.004675%2C%E5%9B%9B%E6%B5%B7%E5%9F%8E%E4%B8%87%E5%8D%9A%E4%B8%AD%E5%BF%83%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1","lat":23.004675,"lng":113.347708},{"id":"gba-chencun-flower","point_ids":[251],"days":[16],"day":"Day 16","spot":"顺德陈村花卉世界","park":"陈村花卉世界主园区地面停车场","city":"佛山","addr":"佛山市顺德区陈村镇牡丹路28号花卉世界园区停车场","fee":"园区多处地面停车场（常规前3小时免费，以现场公示为准）","status":"地面车位宽裕，好停7座MPV","tip":"停近旺林园艺一带可免费搭乘园区观光车（14:30–16:30）轻松赏腊月花海。","sources":[{"label":"佛山文旅资料核实","url":"https://www.amap.com/"}],"checked":"2026-12-27","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=113.161237%2C22.973478%2C%E9%A1%BA%E5%BE%B7%E9%99%88%E6%9D%91%E8%8A%B1%E5%8D%89%E4%B8%96%E7%95%8C%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1","lat":22.973478,"lng":113.161237},{"id":"gba-shunde-daliang","point_ids":[206,207,252,253,254],"days":[16],"day":"Day 16","spot":"顺德大良（清晖园 / 华盖路 / 酒店）","park":"优先停大良所住酒店免费车位，或新世界中心地下车库","city":"佛山","addr":"佛山市顺德区大良街道清晖路片区（酒店停车场 / 新世界中心）","fee":"住大良清晖园旁酒店（亚朵/汉庭/麗枫）可停住客免费车位步行逛吃；商圈临停以现场为准","status":"老城区车位紧，优先停酒店步行","tip":"入住大良后把7座车停好，步行2～10分钟就能连逛清晖园、华盖路、金榜街吃顺德菜与双皮奶，绝不把大车开进窄巷。","sources":[{"label":"出行前以高德/百度实景入口核实","url":"https://www.amap.com/"}],"checked":"2026-12-27","nav_label":"选点确认停车","amap_nav_url":"https://uri.amap.com/search?keyword=%E9%A1%BA%E5%BE%B7%E6%B8%85%E6%99%96%E5%9B%AD%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%BD%9B%E5%B1%B1&callnative=1"}]},{"day":17,"date":"1月18日 周一","city":"新会 · 开平","hotelDay":17,"route":"顺德大良 → 新会小鸟天堂（乘船观鸟）→ 陈皮村吃古井烧鹅 → 开平自力村世遗 → 赤坎古镇夜景","stay":"开平赤坎华侨古镇（1/18～1/19，住 1 晚，优先古镇内/旁，6人3间房）","drive":"顺德→新会约1小时→自力村55分→赤坎10分","morning":"大良早餐（若昨未逛清晖园可 09:00 先逛 45 分钟），09:00～09:45 退房出发开车约 1 小时抵【江门新会小鸟天堂】（周一开！冬季候鸟季乘游船绕独木成林近观白鹭，零步行约 1.5 小时）。","afternoon":"开车 5 分钟抵【新会陈皮村】吃正宗古井烧鹅、陈皮老鸭汤并顺手买陈皮 → 走高速约 55 分钟直达【开平自力村碉楼群】（广东省唯一世界文化遗产，周一开！午后斜阳平地逛铭石楼等约 1～1.5 小时）→ 开车 10 分钟入住【赤坎华侨古镇】。","sunset":"傍晚乘民国复古铛铛车/摇橹船逛600座百年南洋骑楼，晚间看非遗打铁花与火壶实景剧","meals":"早：顺德大良早茶/双皮奶 ｜ 午：新会陈皮村·古井烧鹅与陈皮宴 ｜ 晚：赤坎侨乡黄鳝饭","bring":"赤坎夜间剧场入园后小程序预约场次；带防风外套，江边看打铁花微凉；出发前可电询小鸟天堂船班（0750-6300783）。","rain":"遇雨保留陈皮村美食与赤坎骑楼廊檐/铛铛车；若大雨风急跳过小鸟天堂游船与自力村田野。","focus":"新会坐船看「小鸟天堂」+ 古井烧鹅 + 广东唯一世遗「开平自力村碉楼」+ 赤坎打铁花夜景","skip":"若前一天大良已逛清晖园今早不必早起；小鸟天堂与自力村若遇体乏可按精力取舍","spots":[{"id":255,"day":17,"type":"景点","name":"江门新会小鸟天堂（乘船看候鸟）","addr":"江门市新会区会城街道银湖大道中22号","lat":22.459515,"lng":113.050874,"note":"巴金笔下“鸟的天堂”原型！周一正常开放（常规08:00–17:30，出发前可致电0750-6300783核实游船班次）。1月正值冬季候鸟季，乘游船绕水榕独木成林近距离看成群白鹭，对老人零步行。","amap_nav_url":"https://uri.amap.com/navigation?to=113.050874%2C22.459515%2C%E6%B1%9F%E9%97%A8%E6%96%B0%E4%BC%9A%E5%B0%8F%E9%B8%9F%E5%A4%A9%E5%A0%82&mode=car&coordinate=gaode&callnative=1"},{"id":208,"day":17,"type":"景点","name":"开平自力村碉楼群（世界文化遗产 · 主线）","addr":"江门市开平市塘口镇自力村","lat":22.373453,"lng":112.579467,"note":"广东省唯一世界文化遗产（升为主线必去！）、《让子弹飞》取景地；百年中西合璧古城堡矗立田野，周一正常开放，午后斜阳平地慢逛铭石楼等约1～1.5小时，历史震撼感远胜商业古镇。","amap_nav_url":"https://uri.amap.com/navigation?to=112.579467%2C22.373453%2C%E5%BC%80%E5%B9%B3%E8%87%AA%E5%8A%9B%E6%9D%91%E7%A2%89%E6%A5%BC%E7%BE%A4%EF%BC%88%E4%B8%96%E7%95%8C%E6%96%87%E5%8C%96%E9%81%97%E4%BA%A7%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":209,"day":17,"type":"景点","name":"赤坎华侨古镇（铛铛车 / 摇橹船 / 打铁花夜景）","addr":"江门市开平市赤坎镇堤西路18号","lat":22.324048,"lng":112.591528,"note":"600多座百年南洋骑楼沿潭江排开！可坐民国复古铛铛车、摇橹船，晚上看非遗打铁花与火壶实景剧；60岁以上老人与儿童享优待票（参考约¥75）。","amap_nav_url":"https://uri.amap.com/navigation?to=112.591528%2C22.324048%2C%E8%B5%A4%E5%9D%8E%E5%8D%8E%E4%BE%A8%E5%8F%A4%E9%95%87%EF%BC%88%E9%93%9B%E9%93%9B%E8%BD%A6%20/%20%E6%91%87%E6%A9%B9%E8%88%B9%20/%20%E6%89%93%E9%93%81%E8%8A%B1%E5%A4%9C%E6%99%AF%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"foods":[{"id":256,"day":17,"type":"美食小吃","name":"新会陈皮村 & 古井烧鹅午饭","addr":"江门市新会区会城街道鸟都路1号 / 银湖大道东9号（紧邻小鸟天堂）","lat":22.453448,"lng":113.071306,"note":"距小鸟天堂仅约5分钟车程！午饭必吃荔枝柴烤制的正宗古井烧鹅、陈皮排骨与陈皮老鸭汤，顺手挑选正宗新会陈皮和柑普茶作伴手礼（全天免费开放）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.071306%2C22.453448%2C%E6%96%B0%E4%BC%9A%E9%99%88%E7%9A%AE%E6%9D%91&mode=car&coordinate=gaode&callnative=1"}],"supplies":[],"rainSpots":[],"parking":[{"id":"gba-xinhui-bird","point_ids":[255,256],"days":[17],"day":"Day 17","spot":"新会小鸟天堂 & 陈皮村","park":"小鸟天堂景区停车场 / 新会陈皮村地面停车场","city":"江门","addr":"江门市新会区会城街道银湖大道中22号（小鸟天堂）及鸟都路1号（陈皮村）","fee":"按景区及商业村现场公示计费（地面车场宽敞）","status":"两地仅隔5分钟，好停7座车","tip":"先停小鸟天堂坐船观鸟，出来开5分钟停陈皮村吃古井烧鹅午饭、买新会陈皮。","sources":[{"label":"出行前以高德/百度实景入口核实","url":"https://www.amap.com/"}],"checked":"2026-12-27","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=113.050874%2C22.459515%2C%E5%B0%8F%E9%B8%9F%E5%A4%A9%E5%A0%82%E6%99%AF%E5%8C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1","lat":22.459515,"lng":113.050874},{"id":"gba-zilicun","point_ids":[208],"days":[17],"day":"Day 17","spot":"开平自力村碉楼群","park":"自力村碉楼景区游客中心生态停车场","city":"江门","addr":"江门市开平市塘口镇自力村景区入口停车场","fee":"按景区停车场公示标准收费（参考¥10-15/次）","status":"地面大车位好停","tip":"停在入口大停车场，平地步行进村看世界文化遗产碉楼群。","sources":[{"label":"出行前以高德/百度实景入口核实","url":"https://www.amap.com/"}],"checked":"2026-12-16","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=112.579467%2C22.373453%2C%E8%87%AA%E5%8A%9B%E6%9D%91%E7%A2%89%E6%A5%BC%E6%99%AF%E5%8C%BA%E6%B8%B8%E5%AE%A2%E4%B8%AD%E5%BF%83%E7%94%9F%E6%80%81%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1","lat":22.373453,"lng":112.579467},{"id":"gba-chikan","point_ids":[209,210,211,248],"days":[17],"day":"Day 17","spot":"赤坎华侨古镇","park":"赤坎古镇景区大型停车场","city":"江门","addr":"江门市开平市赤坎镇东和路赤坎华侨古镇游客中心停车场","fee":"住景区官方酒店通常免停车费；散客按公示计费","status":"车位充足","tip":"住景区内酒店可提前报车牌享免费停车与接驳摆渡车直达大堂。","sources":[{"label":"出行前以高德/百度实景入口核实","url":"https://www.amap.com/"}],"checked":"2026-12-16","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=112.588375%2C22.327251%2C%E8%B5%A4%E5%9D%8E%E5%8F%A4%E9%95%87%E6%99%AF%E5%8C%BA%E5%A4%A7%E5%9E%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1","lat":22.327251,"lng":112.588375}]},{"day":18,"date":"1月19日 周二","city":"开平 · 珠海斗门","hotelDay":18,"route":"赤坎晨景 → 珠海太空中心新馆（周二开馆）→ 珠海斗门御温泉（泡汤 + 大餐庙会）","stay":"珠海斗门御温泉片区（1/19～1/20，住 1 晚，6人3间房）","drive":"赤坎→珠海太空中心约1.5小时→斗门御温泉35～40分","morning":"赤坎古镇悠闲逛晨景、喝早茶后约 09:15 退房；走西部沿海高速约 1.5 小时顺路直达金湾【珠海太空中心新馆】（周二开馆！7.6万㎡全室内恒温，进 1:1 天宫空间站舱内并看中国航展重器，游玩 2.5～3 小时）。","afternoon":"14:30 开车约 35～40 分钟前往斗门【珠海御温泉渡假村】办理入住（体力充沛可顺路短逛5分钟外的斗门古街），换上浴衣在 30 余种天然偏硅酸温泉池里慢泡解乏，为后面大桥和澳门日充电。","sunset":"18:00 后全家畅逛【御温泉古风大餐庙会】，凭券无限品尝海鲜烧烤、广式糖水、民俗小食与互动游戏","meals":"早：赤坎早茶 ｜ 午：金湾/太空中心附近简餐 ｜ 晚：御温泉大餐庙会无限畅吃","bring":"务必带泳衣！提醒今晚 17:00 前确认明天【港珠澳大桥游（蓝海豚岛）】实名预约凭证（建议约10:30后场次）。","rain":"珠海太空中心全室内恒温，雨天泡汤也别有韵味，全天雨天友好。","focus":"「珠海太空中心新馆」1:1 天宫空间站 + 冬日「珠海御温泉」真温泉泡汤 & 古风大餐庙会","skip":"若老人对航展馆不感兴趣，可跳过太空中心直接上午1小时车程慢悠悠进御温泉躺平泡汤","spots":[{"id":212,"day":18,"type":"景点","name":"珠海太空中心新馆（中国航展永久展馆）","addr":"珠海市金湾区三灶镇机场路珠海国际航展中心","lat":22.009235,"lng":113.386642,"note":"7.6万㎡全室内恒温新馆，就在开平→珠海西部沿海高速必经入口！有1:1天宫空间站T字构型可进舱参观、中国航展航空航天重器；周二至周日开（逢周一闭馆，Day 18周二开馆）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.386642%2C22.009235%2C%E7%8F%A0%E6%B5%B7%E5%A4%AA%E7%A9%BA%E4%B8%AD%E5%BF%83%E6%96%B0%E9%A6%86%EF%BC%88%E4%B8%AD%E5%9B%BD%E8%88%AA%E5%B1%95%E6%B0%B8%E4%B9%85%E5%B1%95%E9%A6%86%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":257,"day":18,"type":"景点","name":"珠海斗门御温泉 & 大餐庙会（冬日泡汤）","addr":"珠海市斗门区斗门镇黄杨大道西珠海御温泉渡假村","lat":22.246198,"lng":113.196598,"note":"24小时天然偏硅酸真温泉（30余种汤池、石板温泉），1月微凉带长辈泡汤极解乏！每晚18:00–22:00古风大餐庙会凭券畅吃海鲜烧烤、广式糖水与民俗摊档（顺路可短逛5分钟外的斗门古街）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.196598%2C22.246198%2C%E7%8F%A0%E6%B5%B7%E5%BE%A1%E6%B8%A9%E6%B3%89%E6%B8%A1%E5%81%87%E6%9D%91&mode=car&coordinate=gaode&callnative=1"}],"foods":[],"supplies":[],"rainSpots":[],"parking":[{"id":"gba-zhuhai-space","point_ids":[212],"days":[18],"day":"Day 18","spot":"珠海太空中心新馆","park":"珠海国际航展中心地面停车场","city":"珠海","addr":"珠海市金湾区三灶镇机场路珠海国际航展中心P1/P2停车场","fee":"按展馆当日公示收费（平日常免费或低价）","status":"超大地面车场，极好停7座车","tip":"从开平走西部沿海高速过来非常顺路，停好车直接进全室内恒温展馆。","sources":[{"label":"出行前以高德/百度实景入口核实","url":"https://www.amap.com/"}],"checked":"2026-12-16","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=113.386642%2C22.009235%2C%E7%8F%A0%E6%B5%B7%E5%9B%BD%E9%99%85%E8%88%AA%E5%B1%95%E4%B8%AD%E5%BF%83%E5%9C%B0%E9%9D%A2%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1","lat":22.009235,"lng":113.386642},{"id":"gba-yuwenquan","point_ids":[257,258,259,260],"days":[18],"day":"Day 18","spot":"珠海斗门御温泉渡假村","park":"珠海御温泉渡假村地面停车场","city":"珠海","addr":"珠海市斗门区斗门镇黄杨大道西珠海御温泉渡假村","fee":"度假村提供停车场，具体住客优惠与收费标准以现场公示为准；住周边麗枫/轻云酒店享免费车位","status":"地面大车场，好停7座MPV","tip":"距珠海太空中心约35～40分钟车程，把行李放好后安心换浴衣泡汤、逛大餐庙会。","sources":[{"label":"携程及高德资料核实","url":"https://hotels.ctrip.com/hotels/437303.html"}],"checked":"2026-12-27","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=113.196598%2C22.246198%2C%E7%8F%A0%E6%B5%B7%E5%BE%A1%E6%B8%A9%E6%B3%89%E6%B8%A1%E5%81%87%E6%9D%91%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1","lat":22.246198,"lng":113.196598}]},{"day":19,"date":"1月20日 周三","city":"珠海 · 大桥","hotelDay":19,"route":"御温泉早餐退房 → 港珠澳大桥游（登蓝海豚岛）→ 珠海市区连住2晚 → 情侣路日月贝","stay":"珠海拱北情侣路（首推）或横琴口岸（1/20～1/22，连住 2 晚，6人3间房）","drive":"斗门御温泉→大桥口岸50～60分→珠海市区15分","morning":"在御温泉自然醒吃早餐、退房，开车约 50～60 分钟抵【港珠澳大桥珠海公路口岸B区】（建议预约 10:30 后场次，提前 45 分钟安检），刷二代身份证乘专线大巴开上 55 公里跨海大桥、登【蓝海豚岛】看展厅与伶仃洋（往返约 2.5 小时，全程坐车/电梯不累脚）。","afternoon":"午饭后办理【珠海市区酒店】入住（首推拱北/情侣路/吉大片区，连住 2 晚不搬行李，明天过关坐发财车最顺）；小憩后傍晚漫步【情侣路、香炉湾与珠海大剧院（日月贝）】，体力足可选乘【景山公园观光索道】俯瞰山海与大桥。","sunset":"香炉湾海风日落与日月贝海上灯光倒影，晚餐吃清蒸珠海海鲜","meals":"早：御温泉早餐 ｜ 午：拱北/吉大粤菜茶餐厅 ｜ 晚：珠海香洲/湾仔清蒸海鲜家常菜","bring":"游览港珠澳大桥仅须带二代身份证（无需签注）；今晚检查明天去澳门的 6 本港澳通行证与有效澳门签注！","rain":"大桥游小雨常照开（大风以公告为准）；若下午雨大取消海边与索道，回酒店早休为澳门蓄力。","focus":"国之重器「港珠澳大桥游 · 登蓝海豚岛」+ 傍晚情侣路与日月贝看海","skip":"景山索道、会同古村与唐家湾古镇均作备选，不累脚优先早休息","spots":[{"id":219,"day":19,"type":"景点","name":"港珠澳大桥游 · 登蓝海豚岛（珠海公路口岸出发）","addr":"珠海市香洲区港珠澳大桥珠海公路口岸B区旅游检查厅","lat":22.207032,"lng":113.581234,"note":"上海绝没有的国之重器体验！坐专线大巴开上55公里世界最长跨海大桥、登东人工岛看大桥展厅与伶仃洋，往返约2.5小时全程坐车/电梯；须提前1天17点前在“港珠澳大桥游”公众号实名预约，刷身份证无需签注。","amap_nav_url":"https://uri.amap.com/navigation?to=113.581234%2C22.207032%2C%E6%B8%AF%E7%8F%A0%E6%BE%B3%E5%A4%A7%E6%A1%A5%E6%B8%B8%20%C2%B7%20%E7%99%BB%E8%93%9D%E6%B5%B7%E8%B1%9A%E5%B2%9B%EF%BC%88%E7%8F%A0%E6%B5%B7%E5%85%AC%E8%B7%AF%E5%8F%A3%E5%B2%B8%E5%87%BA%E5%8F%91%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":213,"day":19,"type":"景点","name":"珠海大剧院（日月贝）& 情侣路香炉湾","addr":"珠海市香洲区渔湾路129号野狸岛","lat":22.282866,"lng":113.589282,"note":"珠海城市封面地标，沿海平地木栈道散步看海风与傍晚灯光，极其适合老人饭前饭后慢走。","amap_nav_url":"https://uri.amap.com/navigation?to=113.589282%2C22.282866%2C%E7%8F%A0%E6%B5%B7%E5%A4%A7%E5%89%A7%E9%99%A2%EF%BC%88%E6%97%A5%E6%9C%88%E8%B4%9D%EF%BC%89%26%20%E6%83%85%E4%BE%A3%E8%B7%AF%E9%A6%99%E7%82%89%E6%B9%BE&mode=car&coordinate=gaode&callnative=1"},{"id":220,"day":19,"type":"备选","name":"珠海景山公园（观光索道俯瞰山海与大桥）","addr":"珠海市香洲区吉大景山路（景山公园）","lat":22.256973,"lng":113.57277,"note":"下午精力充沛可选：乘观光索道轻松上山（不爬台阶），俯瞰香炉湾、日月贝与港珠澳大桥全貌。","amap_nav_url":"https://uri.amap.com/navigation?to=113.57277%2C22.256973%2C%E7%8F%A0%E6%B5%B7%E6%99%AF%E5%B1%B1%E5%85%AC%E5%9B%AD%EF%BC%88%E8%A7%82%E5%85%89%E7%B4%A2%E9%81%93%E4%BF%AF%E7%9E%B0%E5%B1%B1%E6%B5%B7%E4%B8%8E%E5%A4%A7%E6%A1%A5%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":221,"day":19,"type":"备选","name":"会同古村（岭南古村 · 顺路可选）","addr":"珠海市香洲区唐家湾镇会同社区","lat":22.353657,"lng":113.516765,"note":"保存完好的近代岭南古村与碉楼祠堂，平地安静，体力足可与景山公园二选一。","amap_nav_url":"https://uri.amap.com/navigation?to=113.516765%2C22.353657%2C%E4%BC%9A%E5%90%8C%E5%8F%A4%E6%9D%91%EF%BC%88%E5%B2%AD%E5%8D%97%E5%8F%A4%E6%9D%91%20%C2%B7%20%E9%A1%BA%E8%B7%AF%E5%8F%AF%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":222,"day":19,"type":"备选","name":"唐家湾古镇（山房路 · 顺路可选）","addr":"珠海市香洲区唐家湾镇山房路","lat":22.359152,"lng":113.593303,"note":"百年民国岭南古街，喝茶慢逛，与会同古村二选一或跳过。","amap_nav_url":"https://uri.amap.com/navigation?to=113.593303%2C22.359152%2C%E5%94%90%E5%AE%B6%E6%B9%BE%E5%8F%A4%E9%95%87%EF%BC%88%E5%B1%B1%E6%88%BF%E8%B7%AF%20%C2%B7%20%E9%A1%BA%E8%B7%AF%E5%8F%AF%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"foods":[{"id":214,"day":19,"type":"美食小吃","name":"珠海香洲 / 湾仔海鲜晚饭片区","addr":"珠海市香洲区情侣中路/湾仔海鲜街一带","lat":22.271982,"lng":113.583038,"note":"白灼海虾、清蒸生蚝/海鱼配青菜，口味清鲜不腻，适合全家人聚餐。","amap_nav_url":"https://uri.amap.com/navigation?to=113.583038%2C22.271982%2C%E7%8F%A0%E6%B5%B7%E9%A6%99%E6%B4%B2%20/%20%E6%B9%BE%E4%BB%94%E6%B5%B7%E9%B2%9C%E6%99%9A%E9%A5%AD%E7%89%87%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"}],"supplies":[],"rainSpots":[],"parking":[{"id":"gba-hzmb","point_ids":[219],"days":[19],"day":"Day 19","spot":"港珠澳大桥游（珠海公路口岸）","park":"港珠澳大桥珠海公路口岸地下停车场","city":"珠海","addr":"珠海市香洲区港珠澳大桥珠海公路口岸P2/P3地下社会停车场","fee":"按口岸停车标准计费（约¥8-10/小时，以公示为准）","status":"车位多，电梯直达B区旅游检查厅","tip":"从御温泉出发约50～60分钟，建议预约10:30后场次，提前45分钟到B区旅游检查厅安检。","sources":[{"label":"出行前以高德/百度实景入口核实","url":"https://www.amap.com/"}],"checked":"2026-12-16","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=113.581234%2C22.207032%2C%E6%B8%AF%E7%8F%A0%E6%BE%B3%E5%A4%A7%E6%A1%A5%E7%8F%A0%E6%B5%B7%E5%85%AC%E8%B7%AF%E5%8F%A3%E5%B2%B8%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1","lat":22.207032,"lng":113.581234},{"id":"gba-riyuebei","point_ids":[213,214,220],"days":[19],"day":"Day 19","spot":"珠海日月贝 / 情侣路 / 景山公园","park":"野狸岛地下停车场 / 景山公园停车场","city":"珠海","addr":"珠海市香洲区渔湾路珠海大剧院地下车库（或海韵城车库）","fee":"按商圈/景区标准计费","status":"车位较充足，傍晚稍紧","tip":"海韵城地下车库上楼即到日月贝广场和海边栈道，对老人最省步数。","sources":[{"label":"出行前以高德/百度实景入口核实","url":"https://www.amap.com/"}],"checked":"2026-12-16","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=113.589282%2C22.282866%2C%E9%87%8E%E7%8B%B8%E5%B2%9B%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1","lat":22.282866,"lng":113.589282}]},{"day":20,"date":"1月21日 周四","city":"珠海 · 澳门","hotelDay":19,"route":"【方案A】关闸新上落客区 → 大三巴 → 星际/美高梅跨岛 → 银河/官也街 → 威尼斯人连廊 → 永利皇宫缆车 → 回关闸 ｜ 【方案B】港珠澳大桥珠海口岸发团","stay":"继续住珠海原酒店（连住第 2 晚，次日退房北上广州）","drive":"车停珠海酒店 · 方案A拱北打车+免费发财车 / 方案B大桥口岸集合跟团","morning":"【方案A · 免费发财车】09:00 拱北口岸过关，认准「关闸广场新上落客区」（2026年5月新址，十六浦已停运），乘新葡京（离议事亭480m）、星际酒店或澳门美高梅免费车抵半岛 → 平缓逛【议事亭前地 → 玫瑰堂 → 大三巴下方广场】（跳过大炮台），中午吃葡国菜/茶餐厅。【方案B · 大桥口岸报团】08:00–08:30 抵港珠澳大桥珠海公路口岸3楼珠澳出境厅集合，一次放行过关后全程随纯玩车/6人独立小团游览。","afternoon":"【方案A · 13:00 免费跨岛】避开新葡京离开班次（防21+赌场领票），到【星际酒店 → 澳门银河水晶大堂】（10–20分/班）或【澳门中区 → 威尼斯人西翼】/【澳门美高梅 → 美狮美高梅】免费跨海 → 平路或走带顶棚【望德圣母湾自动步行系统】逛【官也街】吃猪扒包/木糠布丁 → 走【威尼斯人 → 伦敦人 → 巴黎人】二楼全室内恒温连廊（带12岁娃严禁穿行一楼娱乐场！）。","sunset":"16:15 打卡【永利皇宫免费缆车】（周四16:00才开，6座正好包一车厢俯瞰音乐喷泉）；18:15【重要避坑】勿在永利皇宫17:00–21:00坐回关闸车（需消费票），步行几分钟回【威尼斯人西翼大堂 / 伦敦人名汇南翼大堂 / 澳门银河钻石大堂】坐免费发财车直回关闸（5–15分/班）。方案B随团于17:30–18:30经大桥口岸返珠海。","meals":"午：澳门半岛葡国菜/茶餐厅 ｜ 下午茶：官也街猪扒包/木糠布丁 ｜ 晚：回珠海吃热汤家常菜","bring":"全员6人港澳通行证+有效澳门签注、境外流量包、少量港币/葡币现金（的士现金兜底）；手机可先免费注册金沙/银河会员；若报团提前备齐70+老人健康证明（按社方要求）与≥50万境外意外险。","rain":"威尼斯人/伦敦人/巴黎人/银河全室内恒温二楼连廊无缝接驳，下雨完全不受影响！","focus":"2026实测稳线「免费发财车」串联半岛+路氹+永利16:00缆车（另备港珠澳大桥口岸纯玩/6人独立报团方案）","skip":"大炮台长台阶直接跳过；排队超20分钟不死等，6人打2辆的士（起步21葡币）或坐公交（6葡币，微信/支付宝可刷）最省老人体力","spots":[{"id":246,"day":20,"type":"景点","name":"拱北口岸 / 关闸广场新上落客区（发财车起点）","addr":"珠海市香洲区拱北友谊路2号 → 澳门关闸广场新上落客区","lat":22.2158,"lng":113.5503,"note":"【方案A首推入口】2026年5月起关闸发财车统一迁至「关闸广场新上落客区」（别找旧东侧站，十六浦已停运）。09:00过关后坐新葡京（离议事亭约480m）、星际酒店或澳门美高梅免费发财车直达半岛（10–15分/班）。7座车停珠海酒店，打2辆车前往。","amap_nav_url":"https://uri.amap.com/navigation?to=113.5503%2C22.2158%2C%E6%8B%B1%E5%8C%97%E5%8F%A3%E5%B2%B8&mode=car&coordinate=gaode&callnative=1"},{"id":224,"day":20,"type":"景点","name":"澳门议事亭前地 & 玫瑰堂","addr":"澳门半岛议事亭前地 / 新马路","lat":22.190899,"lng":113.545104,"note":"葡式黑白碎石波浪地砖与巴洛克建筑群，平缓热闹；从新葡京步行约480米（若从星际/美高梅可打2辆的士5分钟直达省老人体力）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.545104%2C22.190899%2C%E6%BE%B3%E9%97%A8%E8%AE%AE%E4%BA%8B%E4%BA%AD%E5%89%8D%E5%9C%B0&mode=car&coordinate=gaode&callnative=1"},{"id":225,"day":20,"type":"景点","name":"澳门大三巴牌坊（止步下方广场少爬坡）","addr":"澳门半岛耶稣会纪念广场大三巴牌坊","lat":22.194525,"lng":113.545972,"note":"澳门世界遗产地标；3位70+长辈从议事亭慢步至大三巴下方广场合影即可，直接跳过大炮台长台阶；中午在附近吃葡国菜或茶餐厅。","amap_nav_url":"https://uri.amap.com/navigation?to=113.545972%2C22.194525%2C%E6%BE%B3%E9%97%A8%E5%A4%A7%E4%B8%89%E5%B7%B4%E7%89%8C%E5%9D%8A&mode=car&coordinate=gaode&callnative=1"},{"id":267,"day":20,"type":"景点","name":"星际酒店 / 澳门美高梅（半岛免费跨岛发财车枢纽）","addr":"澳门半岛友谊大马路星际酒店 / 孙逸仙大马路澳门美高梅","lat":22.186709,"lng":113.553175,"note":"【13:00 跨岛关键枢纽】周四稳开 3 条免费跨岛线：① 首选星际酒店 → 澳门银河水晶大堂（09:30–22:00，10–20分/班）；② 澳门中区 → 威尼斯人西翼（11:00–19:00，12–18分/班）；③ 澳门美高梅 → 美狮美高梅（约15分/班）。避坑：勿在新葡京找离开班次（部分需进21+赌场领票，带12岁娃无法入内）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.553175%2C22.186709%2C%E6%BE%B3%E9%97%A8%E6%98%9F%E9%99%85%E9%85%92%E5%BA%97&mode=car&coordinate=gaode&callnative=1"},{"id":268,"day":20,"type":"景点","name":"澳门银河（水晶大堂跨岛落客 · 钻石大堂回关闸）","addr":"澳门路氹城望德圣母湾大马路澳门银河","lat":22.144504,"lng":113.559642,"note":"【路氹核心枢纽】星际跨岛发财车停「水晶大堂」（横琴口岸线也在此上落）；出馆平路步行约610米（8分钟）即抵官也街！傍晚从「钻石大堂」坐免费发财车直回关闸（09:00–23:30，5–15分/班）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.559642%2C22.144504%2C%E6%BE%B3%E9%97%A8%E9%93%B6%E6%B2%B3%E7%BB%BC%E5%90%88%E5%BA%A6%E5%81%87%E5%9F%8E&mode=car&coordinate=gaode&callnative=1"},{"id":227,"day":20,"type":"景点","name":"威尼斯人（西翼）/ 伦敦人（南翼）/ 巴黎人室内连廊","addr":"澳门路氹金光大道望德圣母湾大马路威尼斯人西翼大堂","lat":22.145247,"lng":113.565532,"note":"三座地标由二楼全室内恒温商场连廊打通，看室内大运河、伦敦人与巴黎铁塔（切记：12岁孩子严禁进入或穿行一楼娱乐场，找发财车也走外围/二楼通道！）。晚间回关闸最稳上车点：威尼斯人西翼大堂（09:30–22:00，5–10分/班）或伦敦人名汇南翼大堂（8–12分/班）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.565532%2C22.145247%2C%E6%BE%B3%E9%97%A8%E5%A8%81%E5%B0%BC%E6%96%AF%E4%BA%BA%E9%85%92%E5%BA%97%E8%A5%BF%E7%BF%BC%E5%A4%A7%E5%A0%82&mode=car&coordinate=gaode&callnative=1"},{"id":269,"day":20,"type":"景点","name":"永利皇宫免费观光缆车 & 表演湖（周四16:00开）","addr":"澳门路氹体育馆大马路永利皇宫","lat":22.14513,"lng":113.576442,"note":"周日至周四 16:00–22:00 免费开放（末班21:40；16:00刚开场排队少，6座车厢一家6口正好包一节俯瞰表演湖音乐喷泉）。【重要避坑】2026实测永利皇宫17:00–21:00回关闸需消费凭证，看完请步行几分钟回伦敦人南翼、威尼斯人西翼或银河钻石大堂坐免费车回关闸！","amap_nav_url":"https://uri.amap.com/navigation?to=113.576442%2C22.14513%2C%E6%BE%B3%E9%97%A8%E6%B0%B8%E5%88%A9%E7%9A%87%E5%AE%AB&mode=car&coordinate=gaode&callnative=1"},{"id":270,"day":20,"type":"备选","name":"港珠澳大桥珠海公路口岸（方案B · 报团集合点）","addr":"珠海市香洲区港珠澳大桥珠海公路口岸3楼珠澳出境大厅","lat":22.207032,"lng":113.581234,"note":"【方案B · 报团发团入口】珠澳通道“合作查验、一次放行”走路最少！6人含3位70+老人：强烈建议订「正规无购物纯玩小团 / 6人独立包车团」（避开几十元低价购物团），提前确认：① 70+长者是否收客、免附加费及是否要半年内健康证明；② 配齐保额≥50万境外旅行意外险；③ 写明纯玩无购物。7座车可停珠海酒店打2辆车来，或停口岸P2/P3地下车库。","amap_nav_url":"https://uri.amap.com/navigation?to=113.581234%2C22.207032%2C%E6%B8%AF%E7%8F%A0%E6%BE%B3%E5%A4%A7%E6%A1%A5%E7%8F%A0%E6%B5%B7%E5%85%AC%E8%B7%AF%E5%8F%A3%E5%B2%B8&mode=car&coordinate=gaode&callnative=1"},{"id":223,"day":20,"type":"备选","name":"横琴口岸二层发财车枢纽（住横琴备选入口）","addr":"珠海市横琴粤澳深度合作区横琴口岸二层交通枢纽","lat":22.13763,"lng":113.548065,"note":"若住横琴酒店选此入口：合作查验一次放行，二层乘银河（水晶大堂）/威尼斯人/伦敦人免费发财车10分钟到路氹，再从银河换星际车去半岛。注意回横琴尾班较早：威尼斯人/伦敦人/巴黎人约20:15–20:25收班，银河21:45收班（17:00后30分/班），务必19:30前候车。","amap_nav_url":"https://uri.amap.com/navigation?to=113.548065%2C22.13763%2C%E6%A8%AA%E7%90%B4%E5%8F%A3%E5%B2%B8&mode=car&coordinate=gaode&callnative=1"}],"foods":[{"id":226,"day":20,"type":"美食小吃","name":"氹仔官也街 & 望德圣母湾自动步行系统","addr":"澳门氹仔官也街 / 望德圣母湾大马路自动步行系统","lat":22.150636,"lng":113.562042,"note":"平地美食街吃猪扒包、木糠布丁、水蟹粥！省力妙招：往返威尼斯人西翼与官也街，可走带顶棚平地的「望德圣母湾自动步行系统」（传送带大大减少三位70+长辈步数）；从银河过来平路约8分钟。","amap_nav_url":"https://uri.amap.com/navigation?to=113.562042%2C22.150636%2C%E6%BE%B3%E9%97%A8%E6%B0%B9%E4%BB%94%E5%AE%98%E4%B9%9F%E8%A1%97&mode=car&coordinate=gaode&callnative=1"}],"supplies":[],"rainSpots":[],"parking":[{"id":"gba-hengqin","point_ids":[246,223,215,216],"days":[20],"day":"Day 20","spot":"拱北口岸 / 横琴口岸（澳门1日游）","park":"7座车停珠海酒店车库，打两辆车到拱北口岸（或横琴口岸）落客区","city":"珠海","addr":"珠海市香洲区拱北友谊路2号拱北口岸（或横琴口岸落客区）","fee":"强烈建议车停珠海酒店（拱北口岸车库窄且排队久），打2辆车直达口岸下客最省事","status":"拱北发财车最多；横琴一次放行","tip":"拱北过关后认准2026年5月启用的「关闸广场新上落客区」；切记发财车不限年龄但12岁娃勿穿娱乐场，17:00–21:00勿在永利皇宫坐回关闸车。","sources":[{"label":"出行前以高德/百度实景入口核实","url":"https://www.amap.com/"}],"checked":"2026-12-16","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=113.5503%2C22.2158%2C%E6%8B%B1%E5%8C%97%E5%8F%A3%E5%B2%B8&mode=car&coordinate=gaode&callnative=1","lat":22.2158,"lng":113.5503},{"id":"gba-hzmb","point_ids":[219,270],"days":[19,20],"day":"Day 19 / Day 20","spot":"港珠澳大桥珠海公路口岸（Day 19 大桥游 / Day 20 澳门报团集合）","park":"港珠澳大桥珠海公路口岸地下停车场","city":"珠海","addr":"珠海市香洲区港珠澳大桥珠海公路口岸P2/P3地下社会停车场","fee":"按口岸停车标准计费（约¥8-10/小时，以公示为准）","status":"车位多，电梯直达B区旅游检查厅","tip":"Day 19 提前45分钟到B区安检；若 Day 20 选方案B在口岸集合报团，也可把7座车停珠海酒店打2辆车直达3楼出境厅落客（若自驾停P2/P3库，核实全天封顶收费）。","sources":[{"label":"出行前以高德/百度实景入口核实","url":"https://www.amap.com/"}],"checked":"2026-12-16","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=113.581234%2C22.207032%2C%E6%B8%AF%E7%8F%A0%E6%BE%B3%E5%A4%A7%E6%A1%A5%E7%8F%A0%E6%B5%B7%E5%85%AC%E8%B7%AF%E5%8F%A3%E5%B2%B8%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1","lat":22.207032,"lng":113.581234}]},{"day":21,"date":"1月22日 周五","city":"珠海 · 广州","hotelDay":21,"route":"珠海北上（四选一：中山故居 / 宝墨园 / 长隆自驾 / 科学中心）→ 花城广场 & 珠江夜游","stay":"广州珠江新城 / 客村（1/22～1/25，连住 3 晚，6人3间房）","drive":"珠海北上广州约1.5～2小时（1/22春运首段留足余量）","morning":"08:30 珠海退房北上，沿途四条零绕路主题任选其一：【推荐A · 粤味人文】开35分钟游免费免约的【中山孙中山故居（翠亨村）】，中午吃皮脆爆汁【中山石岐乳鸽】；【备选B · 岭南园林】游番禺【宝墨园 & 沙湾古镇】吃姜埋奶；【备选C · 亲子零步行】7座车直开进【长隆野生动物世界自驾区】；【备选D · 雨天/科技控】逛【广东科学中心】（须提前预约）。","afternoon":"约 14:30～15:30 抵达【广州珠江新城 / 客村】酒店办理入住（连住 3 晚不搬行李）；若精力充沛可打车补逛【备选E · 南越王博物院王墓展区】（须提前预约），17:30 全员在【花城广场 & 海心沙】平地漫步与广州塔合影。","sunset":"19:30 全家 6 人合体乘【珠江夜游游船】坐着 360° 看广州塔小蛮腰、猎德大桥与两岸璀璨夜景","meals":"午：按所选线路（中山石岐乳鸽 / 沙湾姜埋奶 / 长隆或科学中心简餐） ｜ 晚：珠江新城正宗粤菜馆","bring":"全员身份证原件；若选备选C长隆或D科学中心/E南越王须提前网上订票预约；1/22 进入2027春运留意高速车流，非粤A牌避开广州工作日早晚高峰限行；珠江夜游带防风外套。","rain":"遇雨直接切换全室内的【备选D 广东科学中心】或【备选E 南越王博物院】，不受天气影响。","focus":"沿线四大特色自由选一（首推中山故居+石岐乳鸽，上海无同质化）+ 晚间合体「珠江夜游」","skip":"四选一只挑一家核心点，不贪多赶场；下午南越王按老人体力灵活增减","spots":[{"id":261,"day":21,"type":"景点","name":"中山孙中山故居纪念馆（翠亨村 · 推荐方案A）","addr":"中山市南朗街道翠亨村翠亨大道93号","lat":22.442331,"lng":113.528207,"note":"【方案A · 粤味人文首推】距珠海拱北仅35分钟！国家5A景区免费免预约（每天09:00–17:30，17:00停入），全平地看故居、翠亨民居与纪念馆，上海无同质化，逛约1.5小时。","amap_nav_url":"https://uri.amap.com/navigation?to=113.528207%2C22.442331%2C%E5%AD%99%E4%B8%AD%E5%B1%B1%E6%95%85%E5%B1%85%E7%BA%AA%E5%BF%B5%E9%A6%86&mode=car&coordinate=gaode&callnative=1"},{"id":263,"day":21,"type":"备选","name":"番禺宝墨园 & 沙湾古镇（备选B · 岭南园林水乡）","addr":"广州市番禺区沙湾镇紫坭村大川岗","lat":22.894317,"lng":113.294114,"note":"【备选B · 岭南水乡园林】距珠海约1.5小时！08:30–17:00开放，65岁以上免票（成人约¥54），赏巨幅砖雕、锦鲤池与赵泰来藏品馆；出园10分钟可去沙湾古镇吃正宗姜埋奶。","amap_nav_url":"https://uri.amap.com/navigation?to=113.294114%2C22.894317%2C%E5%B9%BF%E5%B7%9E%E7%95%AA%E7%A6%BA%E5%AE%9D%E5%A2%A8%E5%9B%AD&mode=car&coordinate=gaode&callnative=1"},{"id":264,"day":21,"type":"备选","name":"广州长隆野生动物世界自驾区（备选C · 亲子零步行）","addr":"广州市番禺区汉溪大道东299号（北门自驾入口）","lat":23.002637,"lng":113.314688,"note":"【备选C · 亲子惊喜】09:30–18:00开放，7座MPV直接开进自驾区近距离看长颈鹿、斑马、熊，并可乘免费小火车的步行区看考拉与大熊猫，老人省脚！自驾车票需另购，2027年1月4日起按年龄购票，提前官微预约。","amap_nav_url":"https://uri.amap.com/navigation?to=113.314688%2C23.002637%2C%E5%B9%BF%E5%B7%9E%E9%95%BF%E9%9A%86%E9%87%8E%E7%94%9F%E5%8A%A8%E7%89%A9%E4%B8%96%E7%95%8C%E5%8C%97%E9%97%A8%E8%87%AA%E9%A9%BE%E5%8C%BA&mode=car&coordinate=gaode&callnative=1"},{"id":228,"day":21,"type":"备选","name":"广东科学中心（备选D · 雨天/科技控全室内）","addr":"广州市番禺区大学城科普路168号","lat":23.03941,"lng":113.362283,"note":"【备选D · 雨天/科技馆】位于番禺大学城，世界最大科技馆全室内互动；不支持现场购票，若选此方案须提前在「广东科学中心」小程序实名预约（含65+与幼童0元票），周五09:30–16:30开放。","amap_nav_url":"https://uri.amap.com/navigation?to=113.362283%2C23.03941%2C%E5%B9%BF%E4%B8%9C%E7%A7%91%E5%AD%A6%E4%B8%AD%E5%BF%83%EF%BC%88%E5%A4%A7%E5%AD%A6%E5%9F%8E%20%C2%B7%20%E8%8B%A5%E5%A8%83%E6%83%B3%E7%8E%A9%E5%8F%AF%E5%88%86%E5%A4%B4%E6%9B%BF%E6%8D%A2%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":229,"day":21,"type":"备选","name":"南越王博物院 · 王墓展区（备选E · 下午/分头可选）","addr":"广州市越秀区解放北路867号","lat":23.138018,"lng":113.260952,"note":"【备选E · 广州市区】2000年前西汉南越王地下真石室墓原址与丝缕玉衣！65岁以上及18岁以下免票但须在「南越王博物院」公众号实名预约（进墓室下层提前1天另约）。入住珠江新城后按精力打车前往。","amap_nav_url":"https://uri.amap.com/navigation?to=113.260952%2C23.138018%2C%E5%8D%97%E8%B6%8A%E7%8E%8B%E5%8D%9A%E7%89%A9%E9%99%A2%20%C2%B7%20%E7%8E%8B%E5%A2%93%E5%B1%95%E5%8C%BA%EF%BC%882000%E5%B9%B4%E5%89%8D%E8%A5%BF%E6%B1%89%E7%9C%9F%E7%8E%8B%E5%A2%93%E5%8E%9F%E5%9D%80%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":230,"day":21,"type":"景点","name":"花城广场 & 海心沙亚运公园（广州CBD繁华核心）","addr":"广州市天河区珠江新城花城广场","lat":23.119926,"lng":113.324396,"note":"广州最繁华中轴线，全程宽阔平地无台阶，傍晚饭后散步与广州塔隔江合影。","amap_nav_url":"https://uri.amap.com/navigation?to=113.324396%2C23.119926%2C%E8%8A%B1%E5%9F%8E%E5%B9%BF%E5%9C%BA%20%26%20%E6%B5%B7%E5%BF%83%E6%B2%99%E4%BA%9A%E8%BF%90%E5%85%AC%E5%9B%AD%EF%BC%88%E5%B9%BF%E5%B7%9ECBD%E7%B9%81%E5%8D%8E%E6%A0%B8%E5%BF%83%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":231,"day":21,"type":"景点","name":"广州塔 & 珠江夜游游船","addr":"广州市海珠区阅江西路222号（或天字/海心沙码头登船）","lat":23.106404,"lng":113.324558,"note":"强烈推荐乘珠江夜游游船：老人不用走路，吹着江风360°看广州塔小蛮腰、猎德大桥与两岸繁华灯光秀！","amap_nav_url":"https://uri.amap.com/navigation?to=113.324558%2C23.106404%2C%E5%B9%BF%E5%B7%9E%E5%A1%94%20%26%20%E7%8F%A0%E6%B1%9F%E5%A4%9C%E6%B8%B8%E6%B8%B8%E8%88%B9&mode=car&coordinate=gaode&callnative=1"}],"foods":[{"id":262,"day":21,"type":"美食小吃","name":"中山石岐乳鸽 & 脆肉鲩午饭（方案A顺路）","addr":"中山市石岐街道康华路 / 石岐佬片区","lat":22.537282,"lng":113.389098,"note":"逛完翠亨村顺路进石岐吃正宗皮脆爆汁的红烧石岐乳鸽、鲜嫩脆肉鲩和菠萝包，老人孩子都会赞不绝口；饭后经广澳高速约1小时直抵广州珠江新城酒店。","amap_nav_url":"https://uri.amap.com/navigation?to=113.389098%2C22.537282%2C%E4%B8%AD%E5%B1%B1%E7%9F%B3%E5%B2%90%E4%BD%AC%E4%B8%AD%E5%B1%B1%E8%8F%9C%E9%A6%86&mode=car&coordinate=gaode&callnative=1"}],"supplies":[],"rainSpots":[],"parking":[{"id":"gba-zhongshan-sun","point_ids":[261,262],"days":[21],"day":"Day 21","spot":"中山孙中山故居（方案A）","park":"孙中山故居纪念馆景区停车场","city":"中山","addr":"中山市南朗街道翠亨村翠亨大道孙中山故居景区停车场","fee":"按景区停车场现场公示计费","status":"地面大车场，距珠海仅35分钟","tip":"游完故居开车约25分钟到石岐吃乳鸽，餐馆多有门前或地下停车位。","sources":[{"label":"孙中山故居纪念馆官网","url":"https://www.sunyat-sen.org/"}],"checked":"2026-12-27","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=113.528207%2C22.442331%2C%E5%AD%99%E4%B8%AD%E5%B1%B1%E6%95%85%E5%B1%85%E7%BA%AA%E5%BF%B5%E9%A6%86%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1","lat":22.442331,"lng":113.528207},{"id":"gba-baomo","point_ids":[263],"days":[21],"day":"Day 21","spot":"番禺宝墨园 & 沙湾古镇（备选B）","park":"宝墨园正门生态停车场","city":"广州","addr":"广州市番禺区沙湾镇紫坭村村南路宝墨园正门停车场","fee":"按景区停车场现场公示计费","status":"地面车位宽裕","tip":"若走备选B，停宝墨园入口车场，出园10分钟可停沙湾古镇西广场吃姜埋奶。","sources":[{"label":"出行前以高德/百度实景入口核实","url":"https://www.amap.com/"}],"checked":"2026-12-27","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=113.294114%2C22.894317%2C%E5%AE%9D%E5%A2%A8%E5%9B%AD%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1","lat":22.894317,"lng":113.294114},{"id":"gba-chimelong","point_ids":[264],"days":[21],"day":"Day 21","spot":"广州长隆野生动物世界自驾区（备选C）","park":"长隆野生动物世界北门自驾入口及停车场","city":"广州","addr":"广州市番禺区汉溪大道东299号长隆野生动物世界北门","fee":"自驾进乘车区须另购自驾车票；外围停车场按景区公示计费","status":"7座MPV可直接驶入自驾区","tip":"选备选C时直接导航北门自驾区检票口，先自驾游完乘车区再停北门停车场逛熊猫与步行区。","sources":[{"label":"出行前以高德/百度实景入口核实","url":"https://www.amap.com/"}],"checked":"2026-12-27","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=113.314688%2C23.002637%2C%E9%95%BF%E9%9A%86%E9%87%8E%E7%94%9F%E5%8A%A8%E7%89%A9%E4%B8%96%E7%95%8C%E5%8C%97%E9%97%A8&mode=car&coordinate=gaode&callnative=1","lat":23.002637,"lng":113.314688},{"id":"gba-gd-science","days":[21],"day":"Day 21","point_ids":[228],"spot":"广东科学中心（备选D）","park":"广东科学中心北二门室外/室内停车场","city":"广州","addr":"广州市番禺区大学城科普路168号广东科学中心北二门","fee":"参考：室外小车 ¥1.5/小时（12小时封顶 ¥4.5），室内 ¥2.5/小时（封顶 ¥4.5）","status":"车位充足，7座MPV好停","tip":"雨天或科技馆控走备选D时停北二门；须提前在「广东科学中心」小程序实名预约。","sources":[{"label":"官方交通指引核实","url":"https://www.gdsc.cn/"}],"checked":"2026-12-21","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=113.362283%2C23.03941%2C%E5%B9%BF%E4%B8%9C%E7%A7%91%E5%AD%A6%E4%B8%AD%E5%BF%83%E5%8C%97%E4%BA%8C%E9%97%A8%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1","lat":23.03941,"lng":113.362283},{"id":"gba-nanyue-xiguan","point_ids":[229,235,236,237,238,239,265,266],"days":[21,22,23],"day":"Day 21～23","spot":"广州老城区（南越王 / 西关 / 白鹅潭 / 芳村花市 / 一德路）","park":"老城区强烈建议7座车停珠江新城酒店，打两辆车出行","city":"广州","addr":"广州市越秀区解放北路、一德路 / 荔湾区中山七路、白鹅潭及芳村","fee":"老城区车位极紧且窄巷多，腊月花市与一德路年货街周边极易拥堵","status":"建议停酒店打车","tip":"珠江新城打两辆车到陈家祠、白鹅潭、芳村花卉市场或一德路仅20～25分钟，门口上下车老人省心百倍。","sources":[{"label":"出行前以高德/百度实景入口核实","url":"https://www.amap.com/"}],"checked":"2026-12-27","nav_label":"选点确认停车","amap_nav_url":"https://uri.amap.com/search?keyword=%E5%B9%BF%E5%B7%9E%E8%80%81%E5%9F%8E%E5%8C%BA%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E5%B9%BF%E5%B7%9E&callnative=1"}]},{"day":22,"date":"1月23日 周六","city":"广州 · 西关","hotelDay":21,"route":"西关早茶 → 陈家祠 → 永庆坊（或沙面）→ 白鹅潭广东非遗馆 → 芳村腊月花市","stay":"继续住广州原酒店（连住第 2 晚）","drive":"7座车停酒店不开，老城区打两辆网约车","morning":"7座车停酒店不开，打两辆车进老西关叹正宗【广州早茶】（点都德/陶陶居/泮溪，9点前到免排长队）→ 参观【陈家祠】（周六开馆，百余年三雕二塑平地好走，提前预约，65+免票）。","afternoon":"午后在【永庆坊 & 粤剧艺术博物馆】（可听免费粤曲）或【沙面岛】（江边欧式平地）中二选一慢逛 → 14:30 打车 10 分钟抵【白鹅潭大湾区艺术中心 · 广东非遗馆】（全室内恒温看醒狮/英歌舞/龙舟/广绣）；体力允许再打车 10 分钟顺逛芳村【岭南花卉市场 / 广州花卉博览园】，农历腊月十六满街年桔蝴蝶兰年味十足！","sunset":"白鹅潭三江交汇江景或芳村花市晚市，打车回酒店吃晚饭","meals":"早：西关老字号一盅两件早茶 ｜ 午/晚：西关艇仔粥/云吞面或珠江新城家常粤菜","bring":"白鹅潭非遗馆提前7天18:00放号，务必用2个手机号约齐6人名额；今日老城区路窄坚决不开7座车。","rain":"早茶、陈家祠廊檐与白鹅潭超大室内展馆极度雨天友好；遇雨跳过户外花卉市场即可。","focus":"西关早茶 + 「陈家祠」+ 「白鹅潭广东非遗馆」+ 腊月芳村花市年味","skip":"永庆坊与沙面二选一，芳村花卉市场按体力顺路可选，绝不暴走","spots":[{"id":236,"day":22,"type":"景点","name":"陈家祠（广东民间工艺博物馆 · 岭南建筑绝唱）","addr":"广州市荔湾区中山七路恩龙里34号","lat":23.127149,"lng":113.245458,"note":"百余年三雕二塑岭南建筑巅峰，全程平地好走；需在“广东民间工艺博物馆”公众号提前预约（65+免费，逢周二闭馆，Day 22周六开馆）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.245458%2C23.127149%2C%E9%99%88%E5%AE%B6%E7%A5%A0%EF%BC%88%E5%B9%BF%E4%B8%9C%E6%B0%91%E9%97%B4%E5%B7%A5%E8%89%BA%E5%8D%9A%E7%89%A9%E9%A6%86%20%C2%B7%20%E5%B2%AD%E5%8D%97%E5%BB%BA%E7%AD%91%E7%BB%9D%E5%94%B1%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":237,"day":22,"type":"景点","name":"永庆坊 & 粤剧艺术博物馆（老西关骑楼）","addr":"广州市荔湾区恩宁路99号","lat":23.114823,"lng":113.238228,"note":"修旧如旧的西关骑楼与李小龙祖居，粤剧艺术博物馆园林平缓还可听免费粤曲表演；与沙面岛二选一，不暴走。","amap_nav_url":"https://uri.amap.com/navigation?to=113.238228%2C23.114823%2C%E6%B0%B8%E5%BA%86%E5%9D%8A%20%26%20%E7%B2%A4%E5%89%A7%E8%89%BA%E6%9C%AF%E5%8D%9A%E7%89%A9%E9%A6%86%EF%BC%88%E8%80%81%E8%A5%BF%E5%85%B3%E9%AA%91%E6%A5%BC%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":238,"day":22,"type":"备选","name":"沙面岛（江边欧式建筑平地散步）","addr":"广州市荔湾区沙面大街","lat":23.106953,"lng":113.24255,"note":"百年欧陆风情江心小岛，古树荫浓全平地，与永庆坊二选一轻松慢逛。","amap_nav_url":"https://uri.amap.com/navigation?to=113.24255%2C23.106953%2C%E6%B2%99%E9%9D%A2%E5%B2%9B%EF%BC%88%E6%B1%9F%E8%BE%B9%E6%AC%A7%E5%BC%8F%E5%BB%BA%E7%AD%91%E5%B9%B3%E5%9C%B0%E6%95%A3%E6%AD%A5%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":265,"day":22,"type":"备选","name":"芳村岭南花卉市场 / 花卉博览园（腊月花市年味）","addr":"广州市荔湾区芳村大道珠江桥段28号（日间盆栽年桔也可去花博大道101号广州花卉博览园）","lat":23.108921,"lng":113.216198,"note":"距白鹅潭非遗馆打车仅10～15分钟！1/23为农历腊月十六，满街年桔、蝴蝶兰与鲜切花（岭南花卉市场下午17:00后切花最热闹；广州花卉博览园09:00–18:00适合白天逛年桔盆栽），带长辈提前感受广府花街氛围。","amap_nav_url":"https://uri.amap.com/navigation?to=113.216198%2C23.108921%2C%E5%B9%BF%E5%B7%9E%E5%B2%AD%E5%8D%97%E8%8A%B1%E5%8D%89%E5%B8%82%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}],"foods":[{"id":235,"day":22,"type":"美食小吃","name":"荔湾西关老字号早茶片区（点都德 / 陶陶居 / 泮溪）","addr":"广州市荔湾区龙津西路/第十甫路一带","lat":23.121319,"lng":113.246324,"note":"体验广州地道“一盅两件”早茶：虾饺、红米肠、艇仔粥、叉烧包，建议9点前到避开周六长队。","amap_nav_url":"https://uri.amap.com/navigation?to=113.246324%2C23.121319%2C%E8%8D%94%E6%B9%BE%E8%A5%BF%E5%85%B3%E8%80%81%E5%AD%97%E5%8F%B7%E6%97%A9%E8%8C%B6%E7%89%87%E5%8C%BA%EF%BC%88%E7%82%B9%E9%83%BD%E5%BE%B7%20/%20%E9%99%B6%E9%99%B6%E5%B1%85%20/%20%E6%B3%AE%E6%BA%AA%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"supplies":[],"rainSpots":[{"id":239,"day":22,"type":"雨天室内","name":"白鹅潭大湾区艺术中心 · 广东非物质文化遗产馆","addr":"广州市荔湾区白鹅潭南路（三江交汇新地标）","lat":23.100736,"lng":113.240536,"note":"2024年新开顶流文化地标，全室内恒温、江景震撼！广东非遗馆展示醒狮、英歌舞、龙舟、广绣、广彩，免费须提前7天在“白鹅潭大湾区艺术中心预约”小程序预约（周一闭馆，Day 22周六开馆）。","amap_nav_url":"https://uri.amap.com/navigation?to=113.240536%2C23.100736%2C%E7%99%BD%E9%B9%85%E6%BD%AD%E5%A4%A7%E6%B9%BE%E5%8C%BA%E8%89%BA%E6%9C%AF%E4%B8%AD%E5%BF%83%20%C2%B7%20%E5%B9%BF%E4%B8%9C%E9%9D%9E%E7%89%A9%E8%B4%A8%E6%96%87%E5%8C%96%E9%81%97%E4%BA%A7%E9%A6%86&mode=car&coordinate=gaode&callnative=1"}],"parking":[{"id":"gba-nanyue-xiguan","point_ids":[229,235,236,237,238,239,265,266],"days":[21,22,23],"day":"Day 21～23","spot":"广州老城区（南越王 / 西关 / 白鹅潭 / 芳村花市 / 一德路）","park":"老城区强烈建议7座车停珠江新城酒店，打两辆车出行","city":"广州","addr":"广州市越秀区解放北路、一德路 / 荔湾区中山七路、白鹅潭及芳村","fee":"老城区车位极紧且窄巷多，腊月花市与一德路年货街周边极易拥堵","status":"建议停酒店打车","tip":"珠江新城打两辆车到陈家祠、白鹅潭、芳村花卉市场或一德路仅20～25分钟，门口上下车老人省心百倍。","sources":[{"label":"出行前以高德/百度实景入口核实","url":"https://www.amap.com/"}],"checked":"2026-12-27","nav_label":"选点确认停车","amap_nav_url":"https://uri.amap.com/search?keyword=%E5%B9%BF%E5%B7%9E%E8%80%81%E5%9F%8E%E5%8C%BA%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E5%B9%BF%E5%B7%9E&callnative=1"}]},{"day":23,"date":"1月24日 周日","city":"佛山 · 一德路","hotelDay":21,"route":"佛山祖庙高桩醒狮 & 岭南天地 →（南风古灶可选）→ 广州一德路腊月年货手信街","stay":"继续住广州原酒店（连住第 3 晚，今晚打包整理手信）","drive":"珠江新城↔佛山祖庙单程35分；下午停酒店打车逛一德路","morning":"08:45 开车 35 分钟抵佛山禅城，停岭南站地下车库；09:30 入【佛山祖庙】（65+免票！）抢前排看 10:00 场【高桩醒狮与黄飞鸿武术表演】，锣鼓喧天广府年味拉满！中午步行进隔壁【岭南天地】百年镬耳屋街区吃广府菜与双皮奶。","afternoon":"体力足可顺路 10 分钟逛【南风古灶】500年柴烧龙窑；14:30 返回广州把 7 座车停回酒店，打两辆车逛【一德路海味干货年货街】（农历腊月十七年味最浓，09:00–18:00 零售全开，买花胶、瑶柱、煲汤料、广式腊味、利是封与鸡仔饼/老字号点心手信，比商场更有老广特色）。","sunset":"珠江新城收官粤菜大餐（精力极足者傍晚可自愿坐海珠江边有轨电车，不作赶场要求）","meals":"午：佛山岭南天地粤菜/民信双皮奶 ｜ 晚：珠江新城收官粤菜大餐","bring":"祖庙醒狮雨天暂停，出发前看天气；一德路人多勿开车前往；今晚把 6 人行李和广式年货手信打包封箱。","rain":"遇大雨醒狮停演则改逛岭南天地骑楼与老字号手信店/室内茶楼歇脚。","focus":"现场看「佛山祖庙高桩醒狮 + 黄飞鸿武术」+ 腊月「广州一德路」老广年货手信采购","skip":"已精简掉赶场的海珠有轨电车与同质化商场（改为自愿可选），南风古灶按孩子体力选逛","spots":[{"id":240,"day":23,"type":"景点","name":"佛山祖庙（高桩醒狮 + 黄飞鸿武术表演）","addr":"佛山市禅城区祖庙路21号","lat":23.029093,"lng":113.113579,"note":"必看原汁原味高桩醒狮与武术表演（常规每天10:00、14:15、15:30三场，雨天暂停），成人约¥20，65岁以上老人凭身份证免票！1月临近春节年味拉满。","amap_nav_url":"https://uri.amap.com/navigation?to=113.113579%2C23.029093%2C%E4%BD%9B%E5%B1%B1%E7%A5%96%E5%BA%99%EF%BC%88%E9%AB%98%E6%A1%A9%E9%86%92%E7%8B%AE%20%2B%20%E9%BB%84%E9%A3%9E%E9%B8%BF%E6%AD%A6%E6%9C%AF%E8%A1%A8%E6%BC%94%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":242,"day":23,"type":"备选","name":"佛山南风古灶（500年不断火柴烧龙窑 · 亲子可选）","addr":"佛山市禅城区高庙路6号（距祖庙10分钟）","lat":23.005169,"lng":113.077287,"note":"上海看不到的明代500年柴烧龙窑，孩子和老人可体验石湾陶艺拉坯，体力充沛顺路逛1小时。","amap_nav_url":"https://uri.amap.com/navigation?to=113.077287%2C23.005169%2C%E4%BD%9B%E5%B1%B1%E5%8D%97%E9%A3%8E%E5%8F%A4%E7%81%B6%EF%BC%88500%E5%B9%B4%E4%B8%8D%E6%96%AD%E7%81%AB%E6%9F%B4%E7%83%A7%E9%BE%99%E7%AA%91%20%C2%B7%20%E4%BA%B2%E5%AD%90%E5%8F%AF%E9%80%89%EF%BC%89&mode=car&coordinate=gaode&callnative=1"},{"id":243,"day":23,"type":"备选","name":"海珠最美江边有轨电车（傍晚自愿备选 · 不赶场）","addr":"广州市海珠区阅江西路广州塔有轨电车站","lat":23.104592,"lng":113.326414,"note":"精简后改为自愿可选：体力充沛时傍晚可花¥2从广州塔站坐江边观光电车看珠江晚霞，累了直接跳过回酒店整理手信。","amap_nav_url":"https://uri.amap.com/navigation?to=113.326414%2C23.104592%2C%E6%B5%B7%E7%8F%A0%E6%9C%80%E7%BE%8E%E6%B1%9F%E8%BE%B9%E6%9C%89%E8%BD%A8%E7%94%B5%E8%BD%A6%EF%BC%88%E5%B9%BF%E5%B7%9E%E5%A1%94%E7%AB%99%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"foods":[{"id":241,"day":23,"type":"美食小吃","name":"佛山岭南天地（百年镬耳屋古街与午饭）","addr":"佛山市禅城区祖庙大街2号（紧邻祖庙）","lat":23.029947,"lng":113.116384,"note":"出祖庙步行即达，保留百年清代民居与镬耳屋，有民信老铺、太艮堡毋米粥与广府酒家，吃午饭非常舒服。","amap_nav_url":"https://uri.amap.com/navigation?to=113.116384%2C23.029947%2C%E4%BD%9B%E5%B1%B1%E5%B2%AD%E5%8D%97%E5%A4%A9%E5%9C%B0%EF%BC%88%E7%99%BE%E5%B9%B4%E9%95%AC%E8%80%B3%E5%B1%8B%E5%8F%A4%E8%A1%97%E4%B8%8E%E5%8D%88%E9%A5%AD%EF%BC%89&mode=car&coordinate=gaode&callnative=1"}],"supplies":[{"id":266,"day":23,"type":"超市补给","name":"广州一德路海味干货年货街（腊月办广式手信）","addr":"广州市越秀区一德路（地铁6号线一德路站B口）","lat":23.112802,"lng":113.257433,"note":"农历腊月十七年味最足的老广年货街！临街零售店09:00–18:00周末照常营业，买花胶、瑶柱、煲汤料、广式腊味、利是封与鸡仔饼/老字号点心手信。建议把7座车停回酒店后打两辆车前往。","amap_nav_url":"https://uri.amap.com/navigation?to=113.257433%2C23.112802%2C%E5%B9%BF%E5%B7%9E%E4%B8%80%E5%BE%B7%E8%B7%AF%E6%B5%B7%E5%91%B3%E5%B9%B2%E8%B4%A7%E5%B8%82%E5%9C%BA&mode=car&coordinate=gaode&callnative=1"}],"rainSpots":[],"parking":[{"id":"gba-foshan-zumiao","point_ids":[240,241,242],"days":[23],"day":"Day 23","spot":"佛山祖庙 & 岭南天地","park":"岭南站 NOVA / 岭南天地地下停车场","city":"佛山","addr":"佛山市禅城区祖庙路29号岭南站地下停车场","fee":"按商场标准计费（消费可积分抵扣）","status":"大型地下车库好停7座MPV","tip":"停岭南站车库，步行3分钟到祖庙看10:00高桩醒狮，中午直接在岭南天地吃午饭不挪车。","sources":[{"label":"出行前以高德/百度实景入口核实","url":"https://www.amap.com/"}],"checked":"2026-12-16","nav_label":"导航停车场","amap_nav_url":"https://uri.amap.com/navigation?to=113.116384%2C23.029947%2C%E5%B2%AD%E5%8D%97%E7%AB%99NOVA%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1","lat":23.029947,"lng":113.116384},{"id":"gba-nanyue-xiguan","point_ids":[229,235,236,237,238,239,265,266],"days":[21,22,23],"day":"Day 21～23","spot":"广州老城区（南越王 / 西关 / 白鹅潭 / 芳村花市 / 一德路）","park":"老城区强烈建议7座车停珠江新城酒店，打两辆车出行","city":"广州","addr":"广州市越秀区解放北路、一德路 / 荔湾区中山七路、白鹅潭及芳村","fee":"老城区车位极紧且窄巷多，腊月花市与一德路年货街周边极易拥堵","status":"建议停酒店打车","tip":"珠江新城打两辆车到陈家祠、白鹅潭、芳村花卉市场或一德路仅20～25分钟，门口上下车老人省心百倍。","sources":[{"label":"出行前以高德/百度实景入口核实","url":"https://www.amap.com/"}],"checked":"2026-12-27","nav_label":"选点确认停车","amap_nav_url":"https://uri.amap.com/search?keyword=%E5%B9%BF%E5%B7%9E%E8%80%81%E5%9F%8E%E5%8C%BA%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E5%B9%BF%E5%B7%9E&callnative=1"}]},{"day":24,"date":"1月25日 周一","city":"广州 · 返沪","hotelDay":21,"route":"珠江新城退房 → 广州白云机场同店还车 → 6人同飞上海","drive":"珠江新城→白云机场约35～45分钟（春运工作日留足余量）","focus":"按订单在白云机场附近还车 → 前往航站楼飞返上海","skip":"早班机不排早茶，预留航班起飞前至少 2.5 小时抵机场还车","morning":"珠江新城自然醒吃酒店早餐、核对身份证与随身背包退房；开车仅 35～45 分钟直达【广州白云国际机场】租车中心。","afternoon":"按租车订单核对网点、油量、费用及机场接驳，预留时间验车、托运和安检。","sunset":"6人平安飞抵上海","meals":"早：酒店早餐 ｜ 午：视航班时间在机场或提前用餐","stay":"返程","bring":"提前确认满油还车要求并绕车拍还车视频留底；1/25为春运期间工作日，若分到非粤A牌照注意避开早高峰限行时段，并检查7座车二三排不要遗漏老人水杯或孩子玩具。","rain":"雨天提早 20 分钟出发，珠江新城走机场高速全程快速路直达航站楼。","spots":[{"id":245,"day":24,"type":"还车点","name":"广州白云国际机场（7座MPV同店还车 · 6人飞上海）","addr":"机场附近实际还车网点以租车订单为准","lat":23.385447,"lng":113.308398,"note":"按订单核对还车网点、接驳、费用及返程航站楼；为还车、托运和安检预留充足时间。","amap_nav_url":"https://uri.amap.com/search?keyword=%E7%99%BD%E4%BA%91%E6%9C%BA%E5%9C%BA%E7%A7%9F%E8%BD%A6&city=%E5%B9%BF%E5%B7%9E&callnative=1"}],"foods":[],"supplies":[],"rainSpots":[],"parking":[{"id":"gba-baiyun-airport","point_ids":[245],"days":[16,24],"day":"Day 16 / Day 24","spot":"广州白云国际机场取还车","park":"机场租车取还网点（以订单为准）","city":"广州","addr":"广州白云机场附近；具体网点及接驳方式以租车订单为准","fee":"租车公司专用车位按订单规则结算","status":"按神州/一嗨订单指引","tip":"T3 是到达航站楼，不等于取车网点。确认接驳、7座行李空间、取还地点及费用；实际还车网点以订单为准。","sources":[{"label":"出行前以高德/百度实景入口核实","url":"https://www.amap.com/"}],"checked":"2026-12-16","nav_label":"搜索租车网点","amap_nav_url":"https://uri.amap.com/search?keyword=%E7%99%BD%E4%BA%91%E6%9C%BA%E5%9C%BA%E7%A7%9F%E8%BD%A6&city=%E5%B9%BF%E5%B7%9E&callnative=1"}]}];
const SCENIC_GUIDES = [{"name":"大小洞天旅游区","day":"Day 1 (1/2)","duration":"2.5～3 小时","ticket":"门票免费（需实名预约），景区观光车约 ¥28/人（强烈建议购买）。","wheelchair":"景区主路较平缓，礁石拍照点不要让老人攀爬。","route_steps":["景区大门","乘观光车","南山不老松/小洞天","海边椰林步道","灯塔/天空之门远观","乘车出园看日落"],"tips":"建议 15:00 后入园避开暴晒，全程坐观光车到海边平地散步拍照，18:10 左右顺便看崖州湾日落。","lat":18.305968,"lng":109.155969,"miniapp":"三亚大小洞天旅游区","parking_ids":["dongtian"],"intro":"三亚西南海岸 5A 山海景区，以海蚀奇石、摩崖石刻、道教文化与崖州湾海景闻名；中午顺路可先逛崖城老街旁的崖州古城（免费免预约）。","booking":"官网列有“0元购入园”，出行前在大小洞天官网（sanyapark.com）或“三亚大小洞天旅游区”公众号实名领0元票；观光车约¥28/人另购。"},{"name":"南山文化旅游区","day":"Day 2 (1/3)","duration":"4～5 小时","ticket":"成人约 ¥129～145（含观光车套票约 ¥159）；65岁以上老人凭身份证免首道门票，观光车约 ¥30 另购。","wheelchair":"游客中心可免费租借轮椅（押身份证/少量押金），主干道平缓。","route_steps":["不二法门入口","乘观光车","海上观音广场(核心)","缘起楼素斋(午餐)","南山寺/三十三观音堂","乘车返出口"],"tips":"园区单程超 4 公里，带老人**务必买观光车票**！核心只下「海上观音」和「南山寺」两站即可，长寿谷等偏远站可跳过，午饭直接在缘起楼解决。","lat":18.298438,"lng":109.210668,"miniapp":"海南南山文化旅游","parking_ids":["nanshan"],"intro":"以108米海上观音圣像、南山寺及热带佛教园林著称的大型 5A 景区，园区辽阔需留大半天。","booking":"建议提前通过南山官网（nanshan.com）或官方微信公众号“海南南山旅游”购票，按上午/下午票面时段刷购票人二代身份证入园。"},{"name":"西岛海洋文化旅游区（主线）","day":"Day 3 (1/4)","duration":"4～5 小时","ticket":"成人门船票约 ¥98；老人优惠以当天窗口为准（船票一般需另付），岛上观光车必买。","wheelchair":"上下渡船需走跳板，轮椅较不便；晕船或大风浪直接取消。","route_steps":["肖旗港游客中心","乘渡船(约15分)","西岛渔村(逛吃)","乘环岛观光车","牛王岭观景(量力)","15:30前乘船离岛"],"tips":"导航务必搜「西岛游客中心/肖旗港」而非海上西岛。**自带面包水果和水**，不参加水上刺激项目，15:30 前坐船离岛避开返程排队。","lat":18.29168,"lng":109.368977,"miniapp":"三亚西岛海洋文化旅游区","parking_ids":["west-island"],"intro":"肖旗港乘船15分钟登岛的珊瑚老渔村与牛王岭海岛景观，与天涯海角、天涯镇同在三亚西段5公里滨海线上。","booking":"需实名购买门船票，在西岛官网（syxidao.com）或官方小程序/正规平台提前1小时下单；出发前先核对风浪与航班。"},{"name":"天涯海角游览区 & 天涯镇（顺路 / 停航备选）","day":"Day 3 (1/4)","duration":"3～3.5 小时","intro":"两处相距仅5分钟车程：天涯海角是三亚经典5A滨海石刻地标，天涯镇是紧邻其西侧的蓝白海边渔村小镇，同线安排最省力。","booking":"天涯海角免门票但须实名领0元票（关注“天涯海角游览区”微信公众号点“0元门票”，70岁以上刷身份证直入）；天涯镇免费免预约。","ticket":"天涯海角0元票（观光车另购）；天涯镇免费开放。","wheelchair":"天涯海角园内平坦可乘观光车；天涯镇主街较平缓，临海小巷略窄慢行即可。","route_steps":["14:30 天涯海角2号停车场","乘观光车看天涯石/海角石","16:30 顺路开5分赴天涯镇","逛蓝白海边小巷","18:10 海边喝茶看日落"],"tips":"若当天上午上了西岛，下午下岛后视老人体力直接去天涯镇看日落即可，不必贪多连刷三个点。","lat":18.294,"lng":109.3502,"miniapp":"天涯海角游览区","parking_ids":["tianya-haijiao","tianya"]},{"name":"鹿回头风景区","day":"Day 4 (1/5)","duration":"1.5～2 小时","ticket":"门票免费（需提前公众号实名预约，每日限流），往返观光车约 ¥28/人。","wheelchair":"山顶观景台平缓，上下山务必坐观光车。","route_steps":["山脚游客中心","乘观光车上山(10分)","鹿回头雕塑","三亚湾全景日落台","等待18:30城市亮灯","乘车下山赴亚龙湾"],"tips":"16:30 上山最佳，一次看清白天海湾、18:10 日落和 18:30 亮灯夜景。注意山顶风大，给老人多带一件防风外套。","lat":18.225499,"lng":109.502527,"miniapp":"鹿回头风景区","parking_ids":["luhuitou"],"intro":"三亚半岛山顶观景地标，270°俯瞰三亚湾日落与城市亮灯夜景；距半山半岛帆船港仅5分钟车程，极适合下午串联。","booking":"门票免费但需实名领0元票，出行前在鹿回头官网或“鹿回头风景区”公众号/小程序办理并购往返观光车票（约¥28/人）；咨询 0898-88213740。"},{"name":"海南疍家博物馆 & 新村港（顺路串联）","day":"Day 7 (1/8 周五)","duration":"2～2.5 小时","intro":"全国首座以疍家文化为主题的综合博物馆（外形似“疍家帽”），紧邻新村港实景渔排，人文展馆+港湾实景+陵水酸粉无缝衔接。","booking":"免费参观但须实名预约！在“海南疍家博物馆”微信公众号底部菜单/小程序预约，凭二维码或身份证入馆（周一闭馆，Day 7周五正常开放）；咨询 0898-83363118。","ticket":"博物馆免费（实名预约）；新村港/镇区免费开放。","wheelchair":"全馆室内恒温、主展区集中在1～2层，步行距离短，老人极舒适，雨天完全不受影响。","route_steps":["停馆区停车场","刷身份证/预约码入馆","逛疍家历史与民俗主展厅","出馆顺路看新村港渔排","镇上吃免辣陵水酸粉"],"tips":"先看博物馆再看新村港渔排，老人对疍家水上生活更有共鸣；馆内空调凉，随身带件薄外套。","lat":18.417224,"lng":109.979375,"miniapp":"海南疍家博物馆","parking_ids":["tanka-museum","xincun"]},{"name":"兴隆热带植物园","day":"Day 9 (1/10)","duration":"2～3 小时","ticket":"成人约 ¥50，观光车约 ¥20；65岁以上公办优惠以现场为准。","wheelchair":"园内绿荫多、道路基本平缓，雨后红土微滑注意防滑。","route_steps":["正门入园","乘观光车环线","奇花异草/见血封喉","咖啡与可可种植区","品饮区免费喝咖啡可可","出园赴石梅湾"],"tips":"非常受老人欢迎的轻松景区！一路树荫遮阳不晒，终点还能免费品尝兴隆咖啡、可可和香兰茶。","lat":18.733095,"lng":110.196438,"miniapp":"兴隆热带植物园","parking_ids":["xinglong"],"intro":"集中展示热带经济作物、香料、可可与咖啡的科普园林，绿荫充足；同在兴隆镇仅5分钟车程处还有归侨风情的兴隆巴厘村。","booking":"购票前往即可，旺日建议提前线上预订；可在兴隆热带植物园官网（xlrdzwy.com）“预订服务”或主流平台购票，咨询 0898-62554410。"},{"name":"中国（海南）南海博物馆","day":"Day 12 (1/13 周三)","duration":"2.5～3 小时","ticket":"免费参观，预约与开放时间以馆方最新公告为准。常规周二至周日开放，周一闭馆（法定节假日除外）；1月13日为周三。","wheelchair":"国家一级博物馆，全馆室内恒温、直梯扶梯齐全，游客中心可免费借轮椅。","route_steps":["一楼大厅安检","南海人文历史展厅","南海自然生态标本","出水文物/沉船展厅","休息区歇脚","开车5分赴潭门午餐"],"tips":"官网列常规开放时间9:30—17:30、17:00停止入馆；2027年具体开放及预约安排请提前致电0898-62605666确认。馆内空调偏凉，给老人带薄开衫。","lat":19.227697,"lng":110.606434,"miniapp":"中国海南南海博物馆","parking_ids":["south-sea"],"intro":"国家一级综合博物馆，展示南海历史、海上丝路、出水沉船文物与海洋生态，全室内恒温有电梯。","booking":"免费参观但需提前实名预约！在官网（nanhaimuseum.org/cgyy）或微信公众号“中国南海博物馆”菜单“参观导览—门票预约”办理；咨询 0898-62605666（周一闭馆，Day 12周三开放）。"},{"name":"海口骑楼老街 & 云洞日落","day":"Day 13～14","duration":"各 2 小时","ticket":"均免费开放（云洞图书馆入室内需预约，外部海边步道看日落免预约）。","wheelchair":"全程平地无台阶，骑楼连廊可遮阳挡雨，轮椅推行极友好。","route_steps":["Day12 17:30 云洞/世纪公园","看18:05日落+世纪大桥亮灯","Day13 15:30 骑楼中山路","向北步行3分打卡海口钟楼","水巷口吃辣汤饭/买手信"],"tips":"把老街和云洞分成两天傍晚走，既能看海口最美日落，又能慢慢逛南洋建筑吃小吃，完全不累。","lat":20.042682,"lng":110.342036,"miniapp":"海口云洞图书馆 / 骑楼老街","parking_ids":["century","qilou"],"intro":"云洞图书馆与世纪公园看海口湾最美日落；骑楼老街融合南洋与琼北建筑，向北步行3分钟即达百年红砖海口钟楼。","booking":"户外步道、骑楼老街与海口钟楼外景均免费免预约；若进入云洞图书馆室内，需提前通过“海口云洞图书馆”公众号/小程序实名预约。"},{"name":"文昌孔庙 & 文南老街（零挪车串联）","day":"Day 13 (1/14)","duration":"2～2.5 小时","intro":"文昌孔庙（海南第一庙，全国唯一不开南大门的古孔庙）距文南老街仅约250米，停一次车即可步行串联古建、骑楼、老爸茶与白切文昌鸡。","booking":"均无需提前预约；文昌孔庙现场或OTA购票（成人参考约¥13～15，08:30～18:00），文南老街免费开放。","ticket":"文昌孔庙约¥13～15（老人优待以现场为准）；文南老街免费。","wheelchair":"孔庙庭院与文南老街均为平地，老街骑楼连廊可遮阳挡雨，轮椅与老人慢走都很友好。","route_steps":["停文南老街西北侧停车场","步行3分逛文昌孔庙","步行回文南老街骑楼","喝老爸茶歇脚","午饭吃白切文昌鸡配鸡油饭"],"tips":"如需顺路体验航天或椰林，午饭后可二选一前往龙楼片区的【文昌航天科普中心】（全室内免预约）或【东郊椰林】。","lat":19.617297,"lng":110.753529,"miniapp":"文昌孔庙 / 文南老街","parking_ids":["wennan","wenchang-space"]},{"name":"雷琼海口火山群世界地质公园","day":"Day 14 (1/15)","duration":"2～3 小时","ticket":"成人约 ¥54，观光车约 ¥20；65岁以上老人凭身份证免首道门票。","wheelchair":"主步道可走，但核心马鞍岭火山口有较多火山石台阶，老人量力而行。","route_steps":["景区入口","乘观光车","火山科普馆(室内)","火山石古民居","马鞍岭观景台(量力)","乘车出园"],"tips":"不要强求老人爬完马鞍岭所有石阶，走到半山观景台即可远眺；如遇下雨直接替换为全室内的【海南省博物馆】。","lat":19.927625,"lng":110.221197,"miniapp":"海口火山口公园","parking_ids":["volcano"],"intro":"万年前喷发形成的休眠火山群与熔岩隧道，可看马鞍岭火山口、火山科普馆与玄武岩古民居。","booking":"需购景区门票，可通过雷琼地质公园官网或官方微信公众号“海南火山口公园”在线购票，也可现场购票；65岁以上老人凭身份证免首道门票。"},{"name":"海南省博物馆 & 五公祠（文化/雨天线）","day":"Day 14 (1/15 备选)","duration":"3～3.5 小时","intro":"两馆同在海口琼山国兴—海府片区，相距仅5分钟车程：省博展示海南历史与黎苗非遗，五公祠（海南第一楼，2026年修缮重开）纪念苏东坡等五公。","booking":"海南省博物馆免费但需实名预约（“海南省博物馆”公众号或 ticket.hnswb.net，周一闭馆）；五公祠散客免预约，现场窗口购票（日场参考¥17，70岁以上免票）。","ticket":"省博免费；五公祠成人约¥17、优待¥12、70岁以上免票。","wheelchair":"省博全室内恒温有直梯且配免费室外停车场；五公祠园林基本平缓，适合替代火山口爬台阶。","route_steps":["停海南省博物馆室外免费车场","参观海南历史与黎苗非遗馆","开车5分赴五公祠地下车库","慢逛海南第一楼园林","回市区午休再逛骑楼"],"tips":"如果Day 13下雨或老人不想爬火山口石阶，强烈推荐直接切换这条轻松高质的海口文化线！","lat":20.006694,"lng":110.359761,"miniapp":"海南省博物馆 / 海口市五公祠景区","parking_ids":["hainan-museum","wugong-temple"]},{"name":"顺德陈村花卉世界 & 清晖园（腊月花海 + 美食之都）","day":"Day 16 (1/17 周日)","duration":"下午 2～3 小时","intro":"陈村花卉世界为顺德千年花乡，腊月满园年桔与蝴蝶兰且配免费观光车；大良清晖园位列岭南四大名园，出园即华盖路与金榜街美食区。","booking":"陈村花卉世界免费免预约；清晖园每天 09:00–17:30 开放（16:30停入，购票即预约，咨询 0757-22226196）。","ticket":"陈村花卉世界免费入园与免费观光车（少数精品私家花园另收约¥20）；清晖园成人参考约¥15、长者/儿童半价或免票以现场为准。","wheelchair":"两处均平地为主，陈村有免费观光车代步，清晖园紧邻大良所住酒店步行即达。","route_steps":["番禺万博午饭会友","顺路陈村花卉世界乘免费观光车赏年花","入住顺德大良清晖园旁酒店","下午或次早逛清晖园","晚吃顺德毋米粥/桑拿鸡鱼与双皮奶"],"tips":"陈村免费观光车常规 09:30–11:30、14:30–16:30 约每30分钟一班，午饭后到正好搭下午班次！","lat":22.835585,"lng":113.255134,"miniapp":"清晖园博物馆","parking_ids":["gba-chencun-flower","gba-shunde-daliang"]},{"name":"江门新会小鸟天堂 & 开平自力村碉楼 + 赤坎古镇","day":"Day 17 (1/18 周一)","duration":"全天 + 夜景","intro":"新会小鸟天堂（巴金名篇原型）冬季乘船零步行看百鸟与独木成林，紧邻新会陈皮村吃古井烧鹅；午后游广东省唯一世界文化遗产开平自力村碉楼群，傍晚入住百年骑楼赤坎华侨古镇看非遗打铁花。","booking":"小鸟天堂与自力村周一均正常开放，现场或官微购票（小鸟天堂船班可致电 0750-6300783 核实）；赤坎古镇入园后小程序预约当晚剧场。","ticket":"小鸟天堂 70+ 免步行首道门票但游船票另计（成人门船套票约 ¥50–65）；自力村与赤坎古镇 70 岁以上老人凭身份证免大门票，12 岁儿童享半价/优待票（住赤坎官方酒店常含大门票，铛铛车/游船另计）。","wheelchair":"小鸟天堂全程坐游船零步行；自力村田埂平地好走；赤坎配复古铛铛车与摇橹船代步。","route_steps":["10:15 新会小鸟天堂乘游船观候鸟","12:00 陈皮村吃古井烧鹅/买陈皮","15:00 自力村平地逛世界文化遗产碉楼","16:30 入住赤坎古镇坐铛铛车","晚吃黄鳝饭看打铁花与骑楼夜景"],"tips":"四处景点周一全开！江边看打铁花夜晚微凉，给老人孩子备防风外套。","lat":22.373453,"lng":112.579467,"miniapp":"赤坎华侨古镇","parking_ids":["gba-xinhui-bird","gba-zilicun","gba-chikan"]},{"name":"珠海太空中心新馆 & 斗门御温泉（泡汤+大餐庙会）","day":"Day 18 (1/19 周二)","duration":"上午航展馆 + 晚间泡汤庙会","intro":"上午打卡7.6万㎡全室内珠海太空中心新馆（1:1天宫空间站进舱体验），下午35分钟直抵珠海斗门御温泉，24小时天然偏硅酸温泉配每晚古风大餐庙会，冬日带老人充电解乏极舒服。","booking":"太空中心在「珠海太空中心」小程序购票（周一闭馆，Day 18周二开）；御温泉旺季房源紧俏须提前预订套票房或单买温泉+庙会券。","ticket":"太空中心平日成人 ¥168（可买2大1小家庭票约 ¥329），60+ 老人与 6–18 岁青少年优待票平日 ¥88；御温泉无长者免票，住渡假村套票房通常已含温泉+庙会（单买纯温泉成人约 ¥198、温泉+庙会约 ¥420）。","wheelchair":"太空中心全室内电梯无障碍；御温泉主区平缓，老人泡汤每次控制在15分钟内并及时补水。","route_steps":["上午赤坎退房走西部沿海高速抵太空中心","1:1天宫空间站与航展重器打卡","14:30 开车35～40分钟抵斗门御温泉入住","下午慢泡天然偏硅酸温泉","18:00后逛古风大餐庙会畅吃晚餐"],"tips":"记得随行李带泳衣！高血压或心血管长辈泡汤前测血压、选温水池、避免久泡。","lat":22.246198,"lng":113.196598,"miniapp":"珠海太空中心","parking_ids":["gba-zhuhai-space","gba-yuwenquan"]},{"name":"港珠澳大桥游（登蓝海豚岛）& 情侣路日月贝","day":"Day 19 (1/20 周三)","duration":"上午大桥 2.5h + 傍晚海滨","intro":"从御温泉自然醒出发约50～60分钟抵珠海公路口岸，乘专线大巴开上55公里世界最长跨海桥隧登东人工岛（蓝海豚岛）；下午入住珠海市区（连住2晚），傍晚慢逛情侣路香炉湾与日月贝。","booking":"必须在出行前一天 17:00 前在「港珠澳大桥游」公众号实名预约！因当日从斗门出发，建议约 10:30 后场次；刷二代身份证无需签注。","ticket":"大桥游官方优惠期参考约 ¥188～198，长者与儿童约 ¥128（以公众号实时为准）；情侣路与日月贝外观免费。","wheelchair":"大桥全程坐大巴+岛上电梯无坡道；日月贝海韵城地下车库乘梯直达海边平地栈道。","route_steps":["御温泉早餐退房，开车约50～60分抵大桥口岸","提前45分钟到B区安检登车上桥游蓝海豚岛","午饭后办理珠海拱北/横琴酒店入住（连住2晚）","傍晚慢逛情侣路香炉湾与日月贝（体力足加景山索道）"],"tips":"海面风大备防风外套；当晚检查全员 6 本港澳通行证与澳门签注，为次日轻装过关做准备。","lat":22.207032,"lng":113.581234,"miniapp":"港珠澳大桥游","parking_ids":["gba-hzmb","gba-riyuebei"]},{"name":"澳门 1 日游（方案A 发财车0车费环线 / 方案B 港珠澳大桥口岸发团）","day":"Day 20 (1/21 周四)","duration":"08:30～19:00","intro":"提供两套实测方案：【方案A · 免费发财车精华环线（拱北关闸进出）】依托2026核实稳定的金沙/银河/美高梅发财车串联大三巴、官也街、威尼斯人/伦敦人连廊与永利皇宫16:00免费缆车，全程几乎0车费；【方案B · 港珠澳大桥珠海口岸发团】经珠澳“合作查验、一次放行”快捷过关，随纯玩旅游车/6人包车省去换乘找站，最适合带3位70+长辈省心出行。","booking":"全员6人提前办好港澳通行证及有效澳门签注；方案A免费免预约（建议手机先免费注册金沙会/银河会员防偶发查验）；方案B须提前3～7天订正规无购物纯玩小团或6人独立包团，并核实70+老人收客、健康证明与保额≥50万境外险。","ticket":"方案A：发财车、大三巴、官也街、室内连廊与永利皇宫缆车全部免费，仅备少量现金供的士/公交（6葡币）兜底；方案B：避开几十元低价购物团，6人正规纯玩包团/小团以旅行社实报为准（警惕老人年龄附加费）。","wheelchair":"半岛大三巴前斜坡多，3位70+老人止步下方广场合影不爬大炮台；氹仔威尼斯人西翼↔官也街走「望德圣母湾自动步行系统」平地传送带最省脚；路氹三大酒店走二楼电梯连廊。","route_steps":["【方案A】09:00 拱北过关 → 关闸广场新上落客区乘新葡京/星际/美高梅车到半岛","09:45–12:30 议事亭前地 → 玫瑰堂 → 大三巴下方广场 + 午饭","13:00 星际酒店→银河水晶大堂（或中区→威尼斯人西翼 / 美高梅→美狮）免费跨岛","13:45–16:00 官也街（配自动步行系统）→ 威尼斯人/伦敦人/巴黎人二楼室内连廊","16:15 永利皇宫免费缆车（周四16:00开，6人正好一车厢）+ 音乐喷泉","18:15 步行回威尼斯人西翼 / 伦敦人南翼 / 银河钻石大堂乘免费车直回关闸（或走方案B：08:30大桥口岸集合随纯玩车全程直达）"],"tips":"四大2026实测避坑：① 关闸发财车已迁至「关闸广场新上落客区」，十六浦已停运；② 12岁孩子可坐发财车但严禁进入或穿行娱乐场，勿在新葡京坐离开班次（需进赌场领票）；③ 永利皇宫17:00–21:00回关闸需消费票，请回旁边三家坐免费车；④ 排队超20分钟直接打2辆的士（起步21葡币）或坐公交，别让老人久站。","lat":22.145247,"lng":113.565532,"miniapp":"港珠澳大桥珠海口岸 / 拱北口岸","parking_ids":["gba-hengqin","gba-hzmb"]},{"name":"珠海北上广州 · 四大特色备选方案（Day 21 自由挑一）","day":"Day 21 (1/22 周五)","duration":"上午～午后 3～4 小时","intro":"珠海北上广州沿线精选 4 条零绕路主题供全家临场四选一：A 中山孙中山故居+石岐乳鸽（首推，上海无同质化）；B 番禺宝墨园+沙湾古镇姜埋奶（岭南水乡园林）；C 长隆野生动物世界自驾区（7座车直接开入喂动物，娃最爱）；D 广东科学中心（雨天全室内科技馆）。下午入住珠江新城后，体力充沛还可补逛 E 南越王真墓。","booking":"方案A（孙中山故居）免预约免费入馆；备选B（宝墨园）现场/线上买票即可；备选C（长隆自驾）须官微提前订门票与自驾车票；备选D（广东科学中心）不支持现场购票，须提前小程序实名预约；备选E（南越王真墓）提前1天公众号预约。","ticket":"孙中山故居全员免费；宝墨园成人约¥54、65+免票；长隆按年龄购票+自驾车票另计；广东科学中心全票¥60、65+及幼童免票。","wheelchair":"孙中山故居、宝墨园、科学中心均平地友好；长隆自驾区老人全程坐车看猛兽长颈鹿零步行。","route_steps":["08:30 珠海退房北上（留意1/22春运车流）","四选一游玩主景点并就近吃特色午饭","14:30～15:30 入住珠江新城/客村酒店（连住3晚）","17:30 花城广场平地散步 + 19:30 全家乘珠江夜游船"],"tips":"若追求广东独有特色、避免与上海科技馆同质化，首选方案A（翠亨故居+石岐乳鸽）或备选B（宝墨园）；带娃偏爱动物且不下雨可选备选C长隆自驾。","lat":22.442331,"lng":113.528207,"miniapp":"广东科学中心","parking_ids":["gba-zhongshan-sun","gba-baomo","gba-chimelong","gba-gd-science"]},{"name":"广州老西关文化 + 芳村腊月花市（陈家祠 · 白鹅潭非遗馆）","day":"Day 22 (1/23 周六)","duration":"全天轻松逛","intro":"车停珠江新城酒店不开，打两辆车深度游百年西关：老字号一盅两件早茶 → 岭南建筑绝唱陈家祠 → 永庆坊/沙面二选一 → 白鹅潭大湾区艺术中心·广东非遗馆；傍晚顺路打车10分钟到芳村岭南花卉市场/花卉博览园看腊月年桔与蝴蝶兰花海。","booking":"陈家祠（「广东民间工艺博物馆」公众号）与白鹅潭广东非遗馆（「白鹅潭大湾区艺术中心预约」小程序，提前7天18:00放号，6人需2个手机号分约）务必提前实名预约！花卉市场免费免约。","ticket":"陈家祠成人¥10（65+免费）；白鹅潭广东非遗馆与芳村花卉市场均免费。","wheelchair":"陈家祠、白鹅潭非遗馆及沙面/永庆坊主街均平缓且无障碍设施完善。","route_steps":["08:30 打2辆车进西关叹早茶","10:30 陈家祠赏三雕二塑","午后永庆坊听粤曲或沙面江边漫步（二选一）","14:30 白鹅潭广东非遗馆看醒狮英歌龙舟","16:30 可选打车10分钟逛芳村岭南花卉市场感受腊月花海"],"tips":"老城区窄巷绝对不开7座MPV！岭南花卉市场鲜切花17:00后最热闹，白天想看年桔盆栽可打车去广州花卉博览园。","lat":23.100736,"lng":113.240536,"miniapp":"白鹅潭大湾区艺术中心预约","parking_ids":["gba-nanyue-xiguan"]},{"name":"佛山祖庙高桩醒狮 & 广州一德路腊月年货手信街","day":"Day 23 (1/24 周日)","duration":"上午佛山 + 下午老广年货街","intro":"上午开车35分钟到佛山祖庙看锣鼓震天的高桩醒狮与武术，在隔壁岭南天地吃广府午饭（可选南风古灶500年龙窑）；下午车停回酒店后打车逛一德路海味干货年货街，农历腊月十七年味拉满，一次买齐广式腊味、花胶汤料与点心手信。","booking":"佛山祖庙散客可现场或公众号「佛山市祖庙博物馆」购票，免抢号；一德路沿街零售 09:00–18:00 周末正常营业。","ticket":"祖庙成人约 ¥20，60–64岁半价，65岁以上及6岁以下免票；高桩醒狮常规 10:00 / 14:15 / 15:30（雨天暂停）。一德路免费逛街。","wheelchair":"祖庙、岭南天地与一德路均平地，醒狮场提前15分钟占坐席；一德路车流人多建议打车在地铁B口一带上下车。","route_steps":["08:45 开车35分钟停岭南站地下车库","09:30 入祖庙占前排看10:00高桩醒狮+黄飞鸿武术","中午岭南天地吃广府菜+双皮奶（可选南风古灶）","14:30 回广州把7座车停回酒店","打2辆车逛一德路办齐广式腊味/海味/点心年货（海珠有轨电车改为自愿备选）"],"tips":"精简掉了赶场的电车与普通大商场，节奏更从容！今晚把 6 人行李和年货手信全部打包封箱。","lat":23.029093,"lng":113.113579,"miniapp":"佛山市祖庙博物馆","parking_ids":["gba-foshan-zumiao","gba-nanyue-xiguan"]}];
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
    "spot": "西岛（肖旗港码头 · 主线）",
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
    "spot": "天涯海角游览区（停航/备选）",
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
      9,
      10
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
    "day": "Day 8 / Day 9 / Day 10",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E7%9F%B3%E6%A2%85%E6%B9%BE%E6%96%87%E5%8C%96%E6%B5%B7%E6%B9%BE%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%B8%87%E5%AE%81&callnative=1"
  },
  {
    "id": "qiaohai-ranch",
    "point_ids": [
      114
    ],
    "days": [
      11
    ],
    "day": "Day 11",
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
      11
    ],
    "day": "Day 11",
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
      11
    ],
    "day": "Day 11",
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
      11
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
    "day": "Day 11",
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
      11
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
    "day": "Day 11",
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
      12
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
    "day": "Day 12",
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
      12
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
    "day": "Day 12",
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
      13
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
    "day": "Day 13",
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
      13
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
    "day": "Day 13",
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
      13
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
    "day": "Day 13",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E4%B8%9C%E9%83%8A%E6%A4%B0%E6%9E%97%E7%99%BE%E8%8E%B1%E7%8E%9B%E5%BA%A6%E5%81%87%E6%9D%91%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%96%87%E6%98%8C&callnative=1"
  },
  {
    "id": "wenchang-space",
    "point_ids": [
      118
    ],
    "days": [
      13
    ],
    "day": "Day 13",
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
      13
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
    "day": "Day 13",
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
      14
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
    "day": "Day 14",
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
      14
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
    "day": "Day 14",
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
      14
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
    "day": "Day 14",
    "nav_label": "高德选点导航",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E6%B5%B7%E5%8D%97%E7%9C%81%E5%8D%9A%E7%89%A9%E9%A6%86%E5%AE%A4%E5%A4%96%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E6%B5%B7%E5%8F%A3&callnative=1"
  },
  {
    "id": "wugong-temple",
    "point_ids": [
      119
    ],
    "days": [
      14
    ],
    "day": "Day 14",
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
  },
  {
    "id": "gba-baiyun-airport",
    "point_ids": [
      245
    ],
    "days": [
      15,
      24
    ],
    "day": "Day 15 / Day 24",
    "spot": "广州白云国际机场取还车",
    "park": "机场租车取还网点（以订单为准）",
    "city": "广州",
    "addr": "广州白云机场附近；具体网点及接驳方式以租车订单为准",
    "fee": "租车公司专用车位按订单规则结算",
    "status": "按神州/一嗨订单指引",
    "tip": "T3 是到达航站楼，不等于取车网点。取车时确认是否为粤A牌照（外地牌广州工作日早晚高峰限行），并核对7座行李空间与还车接驳。",
    "sources": [
      {
        "label": "出行前以高德/百度实景入口核实",
        "url": "https://www.amap.com/"
      }
    ],
    "checked": "2026-12-27",
    "nav_label": "搜索租车网点",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E7%99%BD%E4%BA%91%E6%9C%BA%E5%9C%BA%E7%A7%9F%E8%BD%A6&city=%E5%B9%BF%E5%B7%9E&callnative=1"
  },
  {
    "id": "gba-baiyun-station",
    "point_ids": [
      202
    ],
    "days": [
      15
    ],
    "day": "Day 15",
    "spot": "广州白云站接站",
    "park": "广州白云站地下社会停车场",
    "city": "广州",
    "addr": "广州市白云区棠棠路广州白云站P1/P2社会车辆停车场",
    "fee": "按现场公示计费，免费时段待核实",
    "status": "临停接人",
    "tip": "按实际到站时间停车后到出站口会合，分享停车场名称、楼层及车位；接人后回白云站附近酒店休息。",
    "sources": [
      {
        "label": "出行前以高德/百度实景入口核实",
        "url": "https://www.amap.com/"
      }
    ],
    "checked": "2026-12-16",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=113.247888%2C23.192446%2C%E5%B9%BF%E5%B7%9E%E7%99%BD%E4%BA%91%E7%AB%99%E5%9C%B0%E4%B8%8B%E7%A4%BE%E4%BC%9A%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1",
    "lat": 23.192446,
    "lng": 113.247888
  },
  {
    "id": "gba-wanbo",
    "point_ids": [
      203
    ],
    "days": [
      16
    ],
    "day": "Day 16",
    "spot": "番禺万博商圈 / 四海城（午饭会友）",
    "park": "四海城 / 万博中心地下停车场",
    "city": "广州",
    "addr": "广州市番禺区汉溪大道东四海城及万博商务区地下车库",
    "fee": "按商圈公示计费，餐厅消费多有停车减免",
    "status": "出发前核实车库限高",
    "tip": "确认7座MPV车库限高，停近电梯区方便长辈上下楼与老友午饭聚餐。",
    "sources": [
      {
        "label": "出行前以高德/百度实景入口核实",
        "url": "https://www.amap.com/"
      }
    ],
    "checked": "2026-12-27",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=113.347708%2C23.004675%2C%E5%9B%9B%E6%B5%B7%E5%9F%8E%E4%B8%87%E5%8D%9A%E4%B8%AD%E5%BF%83%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1",
    "lat": 23.004675,
    "lng": 113.347708
  },
  {
    "id": "gba-chencun-flower",
    "point_ids": [
      251
    ],
    "days": [
      16
    ],
    "day": "Day 16",
    "spot": "顺德陈村花卉世界",
    "park": "陈村花卉世界主园区地面停车场",
    "city": "佛山",
    "addr": "佛山市顺德区陈村镇牡丹路28号花卉世界园区停车场",
    "fee": "园区多处地面停车场（常规前3小时免费，以现场公示为准）",
    "status": "地面车位宽裕，好停7座MPV",
    "tip": "停近旺林园艺一带可免费搭乘园区观光车（14:30–16:30）轻松赏腊月花海。",
    "sources": [
      {
        "label": "佛山文旅资料核实",
        "url": "https://www.amap.com/"
      }
    ],
    "checked": "2026-12-27",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=113.161237%2C22.973478%2C%E9%A1%BA%E5%BE%B7%E9%99%88%E6%9D%91%E8%8A%B1%E5%8D%89%E4%B8%96%E7%95%8C%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1",
    "lat": 22.973478,
    "lng": 113.161237
  },
  {
    "id": "gba-shunde-daliang",
    "point_ids": [
      206,
      207,
      252,
      253,
      254
    ],
    "days": [
      16
    ],
    "day": "Day 16",
    "spot": "顺德大良（清晖园 / 华盖路 / 酒店）",
    "park": "优先停大良所住酒店免费车位，或新世界中心地下车库",
    "city": "佛山",
    "addr": "佛山市顺德区大良街道清晖路片区（酒店停车场 / 新世界中心）",
    "fee": "住大良清晖园旁酒店（亚朵/汉庭/麗枫）可停住客免费车位步行逛吃；商圈临停以现场为准",
    "status": "老城区车位紧，优先停酒店步行",
    "tip": "入住大良后把7座车停好，步行2～10分钟就能连逛清晖园、华盖路、金榜街吃顺德菜与双皮奶，绝不把大车开进窄巷。",
    "sources": [
      {
        "label": "出行前以高德/百度实景入口核实",
        "url": "https://www.amap.com/"
      }
    ],
    "checked": "2026-12-27",
    "nav_label": "选点确认停车",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E9%A1%BA%E5%BE%B7%E6%B8%85%E6%99%96%E5%9B%AD%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E4%BD%9B%E5%B1%B1&callnative=1"
  },
  {
    "id": "gba-xinhui-bird",
    "point_ids": [
      255,
      256
    ],
    "days": [
      17
    ],
    "day": "Day 17",
    "spot": "新会小鸟天堂 & 陈皮村",
    "park": "小鸟天堂景区停车场 / 新会陈皮村地面停车场",
    "city": "江门",
    "addr": "江门市新会区会城街道银湖大道中22号（小鸟天堂）及鸟都路1号（陈皮村）",
    "fee": "按景区及商业村现场公示计费（地面车场宽敞）",
    "status": "两地仅隔5分钟，好停7座车",
    "tip": "先停小鸟天堂坐船观鸟，出来开5分钟停陈皮村吃古井烧鹅午饭、买新会陈皮。",
    "sources": [
      {
        "label": "出行前以高德/百度实景入口核实",
        "url": "https://www.amap.com/"
      }
    ],
    "checked": "2026-12-27",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=113.050874%2C22.459515%2C%E5%B0%8F%E9%B8%9F%E5%A4%A9%E5%A0%82%E6%99%AF%E5%8C%BA%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1",
    "lat": 22.459515,
    "lng": 113.050874
  },
  {
    "id": "gba-zilicun",
    "point_ids": [
      208
    ],
    "days": [
      17
    ],
    "day": "Day 17",
    "spot": "开平自力村碉楼群",
    "park": "自力村碉楼景区游客中心生态停车场",
    "city": "江门",
    "addr": "江门市开平市塘口镇自力村景区入口停车场",
    "fee": "按景区停车场公示标准收费（参考¥10-15/次）",
    "status": "地面大车位好停",
    "tip": "停在入口大停车场，平地步行进村看世界文化遗产碉楼群。",
    "sources": [
      {
        "label": "出行前以高德/百度实景入口核实",
        "url": "https://www.amap.com/"
      }
    ],
    "checked": "2026-12-16",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=112.579467%2C22.373453%2C%E8%87%AA%E5%8A%9B%E6%9D%91%E7%A2%89%E6%A5%BC%E6%99%AF%E5%8C%BA%E6%B8%B8%E5%AE%A2%E4%B8%AD%E5%BF%83%E7%94%9F%E6%80%81%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1",
    "lat": 22.373453,
    "lng": 112.579467
  },
  {
    "id": "gba-chikan",
    "point_ids": [
      209,
      210,
      211,
      248
    ],
    "days": [
      17
    ],
    "day": "Day 17",
    "spot": "赤坎华侨古镇",
    "park": "赤坎古镇景区大型停车场",
    "city": "江门",
    "addr": "江门市开平市赤坎镇东和路赤坎华侨古镇游客中心停车场",
    "fee": "住景区官方酒店通常免停车费；散客按公示计费",
    "status": "车位充足",
    "tip": "住景区内酒店可提前报车牌享免费停车与接驳摆渡车直达大堂。",
    "sources": [
      {
        "label": "出行前以高德/百度实景入口核实",
        "url": "https://www.amap.com/"
      }
    ],
    "checked": "2026-12-16",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=112.588375%2C22.327251%2C%E8%B5%A4%E5%9D%8E%E5%8F%A4%E9%95%87%E6%99%AF%E5%8C%BA%E5%A4%A7%E5%9E%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1",
    "lat": 22.327251,
    "lng": 112.588375
  },
  {
    "id": "gba-zhuhai-space",
    "point_ids": [
      212
    ],
    "days": [
      18
    ],
    "day": "Day 18",
    "spot": "珠海太空中心新馆",
    "park": "珠海国际航展中心地面停车场",
    "city": "珠海",
    "addr": "珠海市金湾区三灶镇机场路珠海国际航展中心P1/P2停车场",
    "fee": "按展馆当日公示收费（平日常免费或低价）",
    "status": "超大地面车场，极好停7座车",
    "tip": "从开平走西部沿海高速过来非常顺路，停好车直接进全室内恒温展馆。",
    "sources": [
      {
        "label": "出行前以高德/百度实景入口核实",
        "url": "https://www.amap.com/"
      }
    ],
    "checked": "2026-12-16",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=113.386642%2C22.009235%2C%E7%8F%A0%E6%B5%B7%E5%9B%BD%E9%99%85%E8%88%AA%E5%B1%95%E4%B8%AD%E5%BF%83%E5%9C%B0%E9%9D%A2%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1",
    "lat": 22.009235,
    "lng": 113.386642
  },
  {
    "id": "gba-yuwenquan",
    "point_ids": [
      257,
      258,
      259,
      260
    ],
    "days": [
      18
    ],
    "day": "Day 18",
    "spot": "珠海斗门御温泉渡假村",
    "park": "珠海御温泉渡假村地面停车场",
    "city": "珠海",
    "addr": "珠海市斗门区斗门镇黄杨大道西珠海御温泉渡假村",
    "fee": "度假村提供停车场，具体住客优惠与收费标准以现场公示为准；住周边麗枫/轻云酒店享免费车位",
    "status": "地面大车场，好停7座MPV",
    "tip": "距珠海太空中心约35～40分钟车程，把行李放好后安心换浴衣泡汤、逛大餐庙会。",
    "sources": [
      {
        "label": "携程及高德资料核实",
        "url": "https://hotels.ctrip.com/hotels/437303.html"
      }
    ],
    "checked": "2026-12-27",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=113.196598%2C22.246198%2C%E7%8F%A0%E6%B5%B7%E5%BE%A1%E6%B8%A9%E6%B3%89%E6%B8%A1%E5%81%87%E6%9D%91%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1",
    "lat": 22.246198,
    "lng": 113.196598
  },
  {
    "id": "gba-hzmb",
    "point_ids": [
      219,
      270
    ],
    "days": [
      19,
      20
    ],
    "day": "Day 19 / Day 20",
    "spot": "港珠澳大桥珠海公路口岸（Day 19 大桥游 / Day 20 澳门报团集合）",
    "park": "港珠澳大桥珠海公路口岸地下停车场",
    "city": "珠海",
    "addr": "珠海市香洲区港珠澳大桥珠海公路口岸P2/P3地下社会停车场",
    "fee": "按口岸停车标准计费（约¥8-10/小时，以公示为准）",
    "status": "车位多，电梯直达B区旅游检查厅",
    "tip": "Day 19 提前45分钟到B区安检；若 Day 20 选方案B在口岸集合报团，也可把7座车停珠海酒店打2辆车直达3楼出境厅落客（若自驾停P2/P3库，核实全天封顶收费）。",
    "sources": [
      {
        "label": "出行前以高德/百度实景入口核实",
        "url": "https://www.amap.com/"
      }
    ],
    "checked": "2026-12-16",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=113.581234%2C22.207032%2C%E6%B8%AF%E7%8F%A0%E6%BE%B3%E5%A4%A7%E6%A1%A5%E7%8F%A0%E6%B5%B7%E5%85%AC%E8%B7%AF%E5%8F%A3%E5%B2%B8%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1",
    "lat": 22.207032,
    "lng": 113.581234
  },
  {
    "id": "gba-riyuebei",
    "point_ids": [
      213,
      214,
      220
    ],
    "days": [
      19
    ],
    "day": "Day 19",
    "spot": "珠海日月贝 / 情侣路 / 景山公园",
    "park": "野狸岛地下停车场 / 景山公园停车场",
    "city": "珠海",
    "addr": "珠海市香洲区渔湾路珠海大剧院地下车库（或海韵城车库）",
    "fee": "按商圈/景区标准计费",
    "status": "车位较充足，傍晚稍紧",
    "tip": "海韵城地下车库上楼即到日月贝广场和海边栈道，对老人最省步数。",
    "sources": [
      {
        "label": "出行前以高德/百度实景入口核实",
        "url": "https://www.amap.com/"
      }
    ],
    "checked": "2026-12-16",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=113.589282%2C22.282866%2C%E9%87%8E%E7%8B%B8%E5%B2%9B%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1",
    "lat": 22.282866,
    "lng": 113.589282
  },
  {
    "id": "gba-hengqin",
    "point_ids": [
      246,
      223,
      215,
      216
    ],
    "days": [
      20
    ],
    "day": "Day 20",
    "spot": "拱北口岸 / 横琴口岸（澳门1日游）",
    "park": "7座车停珠海酒店车库，打两辆车到拱北口岸（或横琴口岸）落客区",
    "city": "珠海",
    "addr": "珠海市香洲区拱北友谊路2号拱北口岸（或横琴口岸落客区）",
    "fee": "强烈建议车停珠海酒店（拱北口岸车库窄且排队久），打2辆车直达口岸下客最省事",
    "status": "拱北发财车最多；横琴一次放行",
    "tip": "拱北过关后认准2026年5月启用的「关闸广场新上落客区」；切记发财车不限年龄但12岁娃勿穿娱乐场，17:00–21:00勿在永利皇宫坐回关闸车。",
    "sources": [
      {
        "label": "出行前以高德/百度实景入口核实",
        "url": "https://www.amap.com/"
      }
    ],
    "checked": "2026-12-16",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=113.5503%2C22.2158%2C%E6%8B%B1%E5%8C%97%E5%8F%A3%E5%B2%B8&mode=car&coordinate=gaode&callnative=1",
    "lat": 22.2158,
    "lng": 113.5503
  },
  {
    "id": "gba-zhongshan-sun",
    "point_ids": [
      261,
      262
    ],
    "days": [
      21
    ],
    "day": "Day 21",
    "spot": "中山孙中山故居（方案A）",
    "park": "孙中山故居纪念馆景区停车场",
    "city": "中山",
    "addr": "中山市南朗街道翠亨村翠亨大道孙中山故居景区停车场",
    "fee": "按景区停车场现场公示计费",
    "status": "地面大车场，距珠海仅35分钟",
    "tip": "游完故居开车约25分钟到石岐吃乳鸽，餐馆多有门前或地下停车位。",
    "sources": [
      {
        "label": "孙中山故居纪念馆官网",
        "url": "https://www.sunyat-sen.org/"
      }
    ],
    "checked": "2026-12-27",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=113.528207%2C22.442331%2C%E5%AD%99%E4%B8%AD%E5%B1%B1%E6%95%85%E5%B1%85%E7%BA%AA%E5%BF%B5%E9%A6%86%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1",
    "lat": 22.442331,
    "lng": 113.528207
  },
  {
    "id": "gba-baomo",
    "point_ids": [
      263
    ],
    "days": [
      21
    ],
    "day": "Day 21",
    "spot": "番禺宝墨园 & 沙湾古镇（备选B）",
    "park": "宝墨园正门生态停车场",
    "city": "广州",
    "addr": "广州市番禺区沙湾镇紫坭村村南路宝墨园正门停车场",
    "fee": "按景区停车场现场公示计费",
    "status": "地面车位宽裕",
    "tip": "若走备选B，停宝墨园入口车场，出园10分钟可停沙湾古镇西广场吃姜埋奶。",
    "sources": [
      {
        "label": "出行前以高德/百度实景入口核实",
        "url": "https://www.amap.com/"
      }
    ],
    "checked": "2026-12-27",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=113.294114%2C22.894317%2C%E5%AE%9D%E5%A2%A8%E5%9B%AD%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1",
    "lat": 22.894317,
    "lng": 113.294114
  },
  {
    "id": "gba-chimelong",
    "point_ids": [
      264
    ],
    "days": [
      21
    ],
    "day": "Day 21",
    "spot": "广州长隆野生动物世界自驾区（备选C）",
    "park": "长隆野生动物世界北门自驾入口及停车场",
    "city": "广州",
    "addr": "广州市番禺区汉溪大道东299号长隆野生动物世界北门",
    "fee": "自驾进乘车区须另购自驾车票；外围停车场按景区公示计费",
    "status": "7座MPV可直接驶入自驾区",
    "tip": "选备选C时直接导航北门自驾区检票口，先自驾游完乘车区再停北门停车场逛熊猫与步行区。",
    "sources": [
      {
        "label": "出行前以高德/百度实景入口核实",
        "url": "https://www.amap.com/"
      }
    ],
    "checked": "2026-12-27",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=113.314688%2C23.002637%2C%E9%95%BF%E9%9A%86%E9%87%8E%E7%94%9F%E5%8A%A8%E7%89%A9%E4%B8%96%E7%95%8C%E5%8C%97%E9%97%A8&mode=car&coordinate=gaode&callnative=1",
    "lat": 23.002637,
    "lng": 113.314688
  },
  {
    "id": "gba-gd-science",
    "days": [
      21
    ],
    "day": "Day 21",
    "point_ids": [
      228
    ],
    "spot": "广东科学中心（备选D）",
    "park": "广东科学中心北二门室外/室内停车场",
    "city": "广州",
    "addr": "广州市番禺区大学城科普路168号广东科学中心北二门",
    "fee": "参考：室外小车 ¥1.5/小时（12小时封顶 ¥4.5），室内 ¥2.5/小时（封顶 ¥4.5）",
    "status": "车位充足，7座MPV好停",
    "tip": "雨天或科技馆控走备选D时停北二门；须提前在「广东科学中心」小程序实名预约。",
    "sources": [
      {
        "label": "官方交通指引核实",
        "url": "https://www.gdsc.cn/"
      }
    ],
    "checked": "2026-12-21",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=113.362283%2C23.03941%2C%E5%B9%BF%E4%B8%9C%E7%A7%91%E5%AD%A6%E4%B8%AD%E5%BF%83%E5%8C%97%E4%BA%8C%E9%97%A8%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1",
    "lat": 23.03941,
    "lng": 113.362283
  },
  {
    "id": "gba-nanyue-xiguan",
    "point_ids": [
      229,
      235,
      236,
      237,
      238,
      239,
      265,
      266
    ],
    "days": [
      21,
      22,
      23
    ],
    "day": "Day 21～23",
    "spot": "广州老城区（南越王 / 西关 / 白鹅潭 / 芳村花市 / 一德路）",
    "park": "老城区强烈建议7座车停珠江新城酒店，打两辆车出行",
    "city": "广州",
    "addr": "广州市越秀区解放北路、一德路 / 荔湾区中山七路、白鹅潭及芳村",
    "fee": "老城区车位极紧且窄巷多，腊月花市与一德路年货街周边极易拥堵",
    "status": "建议停酒店打车",
    "tip": "珠江新城打两辆车到陈家祠、白鹅潭、芳村花卉市场或一德路仅20～25分钟，门口上下车老人省心百倍。",
    "sources": [
      {
        "label": "出行前以高德/百度实景入口核实",
        "url": "https://www.amap.com/"
      }
    ],
    "checked": "2026-12-27",
    "nav_label": "选点确认停车",
    "amap_nav_url": "https://uri.amap.com/search?keyword=%E5%B9%BF%E5%B7%9E%E8%80%81%E5%9F%8E%E5%8C%BA%20%E5%81%9C%E8%BD%A6%E5%9C%BA&city=%E5%B9%BF%E5%B7%9E&callnative=1"
  },
  {
    "id": "gba-foshan-zumiao",
    "point_ids": [
      240,
      241,
      242
    ],
    "days": [
      23
    ],
    "day": "Day 23",
    "spot": "佛山祖庙 & 岭南天地",
    "park": "岭南站 NOVA / 岭南天地地下停车场",
    "city": "佛山",
    "addr": "佛山市禅城区祖庙路29号岭南站地下停车场",
    "fee": "按商场标准计费（消费可积分抵扣）",
    "status": "大型地下车库好停7座MPV",
    "tip": "停岭南站车库，步行3分钟到祖庙看10:00高桩醒狮，中午直接在岭南天地吃午饭不挪车。",
    "sources": [
      {
        "label": "出行前以高德/百度实景入口核实",
        "url": "https://www.amap.com/"
      }
    ],
    "checked": "2026-12-16",
    "nav_label": "导航停车场",
    "amap_nav_url": "https://uri.amap.com/navigation?to=113.116384%2C23.029947%2C%E5%B2%AD%E5%8D%97%E7%AB%99NOVA%E5%9C%B0%E4%B8%8B%E5%81%9C%E8%BD%A6%E5%9C%BA&mode=car&coordinate=gaode&callnative=1",
    "lat": 23.029947,
    "lng": 113.116384
  }
];
const PACKING_CHECKLIST = [{"cat":"证件与金融","items":["4 人身份证原件（务必随身带！65岁以上免门票、坐船、博物馆、免税全要刷）","6 人港澳通行证原件 + 有效澳门签注（Day 20 澳门1日游必查，老人和孩子都要提前办好）","驾驶证原件 + 信用卡（租车押金）","老人医保卡 + 既往病历摘要/近期体检或处方单拍照存手机","短期境内旅游意外险保单（含老人及突发急性病医疗）"]},{"cat":"衣物与防滑（应对南北温差）","items":["三亚段：短袖、透气薄长袖、防晒冰袖/遮阳帽、墨镜","万宁/琼海/文昌/海口段：抓绒/针织开衫 + 轻薄防风外套或薄羽绒（降温阴雨仅14-18℃）","防滑平底运动鞋（每人必带，不穿酒店一次性拖鞋进浴室或走海边）","晴雨折叠伞 2～3 把 + 一次性轻便雨衣（海边风大打伞不便时用）","泳衣与贴身换洗衣物（Day 18 珠海斗门御温泉泡天然真温泉用）"]},{"cat":"老人健康与随车神器","items":["常用处方药（降压/降糖/心脏药等，多备3-5天量，分开放置不放同一箱）","便携电子血压计、晕船贴/晕车药、创可贴、肠胃药、防蚊液","轻便折叠小凳 1～2 把（排队、海边看日落随时坐）","便携保温杯（老人习惯喝热水，景区和路上极实用）"]},{"cat":"自驾车内必备","items":["手机车载支架 + 多口车载充电器 + 长充电线","落地后在超市买：整箱矿泉水(24瓶)、常温牛奶、低糖面包、抽纸/湿巾、垃圾袋","取车绕车拍视频检查：玻璃、轮毂、划痕、备胎；问清海口站还车网点的具体位置和营业时间"]}];
const BOOKING_CHECKLIST = [
  {
    "id": "b-daxiaodongtian",
    "day": 1,
    "date": "1/2 周六",
    "name": "大小洞天旅游区",
    "priority": "主线必约",
    "channel": "微信公众号「三亚大小洞天旅游区」或 sanyapark.com",
    "tip": "免门票但须实名领 0 元票，建议提前 1～3 天办好；园内观光车约 ¥28/人现场或线上另购。"
  },
  {
    "id": "b-nanshan",
    "day": 2,
    "date": "1/3 周日",
    "name": "南山文化旅游区",
    "priority": "建议提前购票",
    "channel": "微信公众号「海南南山旅游」或 nanshan.com",
    "tip": "提前买票选上午时段，刷身份证入园更省排队；65 岁以上免首道门票，观光车约 ¥30 另购。"
  },
  {
    "id": "b-xidao",
    "day": 3,
    "date": "1/4 周一",
    "name": "西岛海洋文化旅游区（门船票）",
    "priority": "主线提前购票",
    "channel": "微信公众号/官网 syxidao.com 或正规平台",
    "tip": "需提前至少 1 小时实名购买门船票；出发前一天看风浪与航班通知，登岛必买岛上观光车。"
  },
  {
    "id": "b-tianyahaijiao",
    "day": 3,
    "date": "1/4 周一",
    "name": "天涯海角游览区（停航备选）",
    "priority": "备选按需约",
    "channel": "微信公众号「天涯海角游览区」",
    "tip": "仅在西岛停航或不上岛时办理：点菜单领 0 元实名票（70 岁以上刷身份证直入）。"
  },
  {
    "id": "b-luhuitou",
    "day": 4,
    "date": "1/5 周二",
    "name": "鹿回头风景区",
    "priority": "主线必约",
    "channel": "微信公众号/小程序「鹿回头风景区」",
    "tip": "免费但每日限流，须实名领 0 元票并建议直接购往返观光车票（约 ¥28/人）。"
  },
  {
    "id": "b-danjia",
    "day": 7,
    "date": "1/8 周五",
    "name": "海南疍家博物馆",
    "priority": "主线必约",
    "channel": "微信公众号「海南疍家博物馆」",
    "tip": "免费全室内，须提前实名预约（周一闭馆，Day 7 周五正常开馆），刷二维码或身份证入馆。"
  },
  {
    "id": "b-nanhai",
    "day": 12,
    "date": "1/13 周三",
    "name": "中国（海南）南海博物馆",
    "priority": "主线必约",
    "channel": "微信公众号「中国南海博物馆」或 nanhaimuseum.org",
    "tip": "免费全室内有电梯，须提前实名预约（周一闭馆，Day 12 周三正常开馆，以馆方公告为准）。"
  },
  {
    "id": "b-yundong",
    "day": 13,
    "date": "1/14 周四",
    "name": "海口云洞图书馆（仅进室内）",
    "priority": "备选按需约",
    "channel": "微信公众号/小程序「海口云洞图书馆」",
    "tip": "只在外部海边步道看日落免预约；若想进室内看书拍照，名额较紧需提前预约。"
  },
  {
    "id": "b-hainan-museum",
    "day": 14,
    "date": "1/15 周五",
    "name": "海南省博物馆（雨天/文化线）",
    "priority": "备选按需约",
    "channel": "微信公众号「海南省博物馆」或 ticket.hnswb.net",
    "tip": "免费全室内恒温，走文化/雨天线替代火山口时提前实名预约（周一闭馆，Day 14 周五开馆）。"
  },
  {
    "id": "b-baiyun-transfer",
    "day": 15,
    "date": "1/16 周六",
    "name": "广州会合：核对机票、火车票与租车",
    "priority": "出发前核对",
    "channel": "航司、12306及租车订单",
    "tip": "1/16 HO1869预计17:30抵T3，火车预计21:30抵广州白云站；核对车次、网点接驳与酒店房数。"
  },
  {
    "id": "b-zhuhai-space",
    "day": 18,
    "date": "1/19 周二",
    "name": "珠海太空中心新馆（中国航展馆）",
    "priority": "建议提前购票",
    "channel": "微信小程序「珠海太空中心」或携程/美团",
    "tip": "周二至周日开放（逢周一闭馆，Day 18周二开馆）；提前买亲子/优待票省排队。"
  },
  {
    "id": "b-yuwenquan",
    "day": 18,
    "date": "1/19 周二",
    "name": "珠海斗门御温泉（温泉房 / 温泉+大餐庙会套票）",
    "priority": "主线提前订",
    "channel": "携程或「御温泉」官方渠道",
    "tip": "1月旺季温泉房紧俏，建议提前订好渡假村套票房；若住周边麗枫/轻云酒店，提前买好温泉+大餐庙会联票。"
  },
  {
    "id": "b-hzmb",
    "day": 19,
    "date": "1/20 周三",
    "name": "港珠澳大桥游（登蓝海豚岛）",
    "priority": "主线必约",
    "channel": "微信公众号「港珠澳大桥游」",
    "tip": "必须在出行前一天 17:00 前完成实名预约购票！因当日从御温泉出发，建议约 10:30 后场次；无需通行证，刷二代身份证。"
  },
  {
    "id": "b-macau-pass",
    "day": 20,
    "date": "1/21 周四",
    "name": "港澳通行证与澳门有效签注（全员6人）",
    "priority": "主线必办",
    "channel": "出发前在户籍地/居住地出入境大厅自助机办理",
    "tip": "全员6人（含3位70+老人与12岁娃）核验港澳通行证与有效澳门签注；若选方案B在港珠澳大桥珠海口岸报团，务必选无购物纯玩/6人独立小团，并提前核实70+老人健康证明要求及保额≥50万境外意外险。"
  },
  {
    "id": "b-day21-opt",
    "day": 21,
    "date": "1/22 周五",
    "name": "Day 21 备选场馆（长隆自驾 / 科学中心 / 南越王按需约）",
    "priority": "备选按需约",
    "channel": "长隆旅游小程序 / 广东科学中心小程序 / 南越王博物院公众号",
    "tip": "方案A（中山孙中山故居）与备选B（宝墨园）免预约；若选备选C长隆须提前买门票+自驾车票；若选备选D广东科学中心不支持现场买票，须提前小程序实名预约；若逛备选E南越王真墓须提前1天另约“墓室下层”。"
  },
  {
    "id": "b-chenclan",
    "day": 22,
    "date": "1/23 周六",
    "name": "陈家祠（广东民间工艺博物馆）",
    "priority": "主线必约",
    "channel": "微信公众号「广东民间工艺博物馆」",
    "tip": "65岁以上免票，周末游客多务必提前实名预约入馆时段（逢周二闭馆，Day 22周六开馆）。"
  },
  {
    "id": "b-baietan",
    "day": 22,
    "date": "1/23 周六",
    "name": "白鹅潭大湾区艺术中心 · 广东非遗馆",
    "priority": "主线必约",
    "channel": "微信小程序「白鹅潭大湾区艺术中心预约」",
    "tip": "免费但极热门！提前 7 天每天 18:00 放号；每个手机号最多约 5 人，6 人须用 2 位成人的手机号分别预约（周一闭馆）。"
  }
];
const HOSPITALS = [{"seg":"Day 1～4 · 三亚市区","name":"三亚市人民医院（华西三亚医院）","level":"三甲","addr":"三亚市天涯区解放路 558 号","tel":"0898-88557733","note":"24小时急诊，心脑血管急症救治完善","amap_nav":"https://uri.amap.com/search?keyword=%E4%B8%89%E4%BA%9A%E5%B8%82%E4%BA%BA%E6%B0%91%E5%8C%BB%E9%99%A2&city=%E4%B8%89%E4%BA%9A&callnative=1","lat":18.2528,"lng":109.5119},{"seg":"Day 4～5 · 海棠湾","name":"解放军总医院海南医院（301 医院）","level":"三甲","addr":"三亚市海棠湾江林路 80 号","tel":"0898-96301","note":"24小时热线 0898-96301 / 总机 0898-38866666","amap_nav":"https://uri.amap.com/search?keyword=%E8%A7%A3%E6%94%BE%E5%86%9B%E6%80%BB%E5%8C%BB%E9%99%A2%E6%B5%B7%E5%8D%97%E5%8C%BB%E9%99%A2&city=%E4%B8%89%E4%BA%9A&callnative=1","lat":18.3562,"lng":109.7368},{"seg":"Day 6～7 · 陵水","name":"陵水黎族自治县人民医院","level":"二甲综合","addr":"陵水县椰林镇陵文路 232 号","tel":"0898-83300004","note":"青岛大学附属医院海南分院，24小时急诊","amap_nav":"https://uri.amap.com/search?keyword=%E9%99%B5%E6%B0%B4%E9%BB%8E%E6%97%8F%E8%87%AA%E6%B2%BB%E5%8E%BF%E4%BA%BA%E6%B0%91%E5%8C%BB%E9%99%A2&city=%E9%99%B5%E6%B0%B4&callnative=1","lat":18.506,"lng":110.0372},{"seg":"Day 8～10 · 万宁","name":"万宁市人民医院","level":"三级综合","addr":"万宁市环市三东路 1 号","tel":"0898-62268633","note":"胸痛中心 / 卒中中心 / 创伤中心，24小时急诊","amap_nav":"https://uri.amap.com/search?keyword=%E4%B8%87%E5%AE%81%E5%B8%82%E4%BA%BA%E6%B0%91%E5%8C%BB%E9%99%A2&city=%E4%B8%87%E5%AE%81&callnative=1","lat":18.7965,"lng":110.391},{"seg":"Day 11～12 · 琼海","name":"琼海市人民医院","level":"三甲","addr":"琼海市嘉积镇富海路 33 号","tel":"0898-62931453","note":"海南东部区域医疗中心，24小时急诊","amap_nav":"https://uri.amap.com/search?keyword=%E7%90%BC%E6%B5%B7%E5%B8%82%E4%BA%BA%E6%B0%91%E5%8C%BB%E9%99%A2&city=%E7%90%BC%E6%B5%B7&callnative=1","lat":19.246,"lng":110.4668},{"seg":"Day 12～13 · 文昌","name":"文昌市人民医院（同济文昌医院）","level":"三甲","addr":"文昌市文城镇文清大道 42 号","tel":"0898-63222279","note":"急诊科专线 0898-63222279 / 总机 0898-63222195","amap_nav":"https://uri.amap.com/search?keyword=%E6%96%87%E6%98%8C%E5%B8%82%E4%BA%BA%E6%B0%91%E5%8C%BB%E9%99%A2&city=%E6%96%87%E6%98%8C&callnative=1","lat":19.6122,"lng":110.7535},{"seg":"Day 13～15 · 海口","name":"海南省人民医院（秀英院区）","level":"三甲","addr":"海口市秀英区秀华路 19 号","tel":"0898-963399","note":"全省综合实力最强三甲，高级卒中/胸痛中心","amap_nav":"https://uri.amap.com/search?keyword=%E6%B5%B7%E5%8D%97%E7%9C%81%E4%BA%BA%E6%B0%91%E5%8C%BB%E9%99%A2&city=%E6%B5%B7%E5%8F%A3&callnative=1","lat":20.0068,"lng":110.2896},{"seg":"Day 17 · 江门开平","name":"开平市中心医院","level":"三甲综合","addr":"江门市开平市长沙街道三江大道A8号","tel":"0750-2371620","note":"开平区域急诊中心，距赤坎古镇约15～20分钟车程","amap_nav":"https://uri.amap.com/search?keyword=%E5%BC%80%E5%B9%B3%E5%B8%82%E4%B8%AD%E5%BF%83%E5%8C%BB%E9%99%A2&city=%E6%B1%9F%E9%97%A8&callnative=1","lat":22.371763,"lng":112.669334},{"seg":"Day 18～20 · 珠海","name":"珠海市人民医院（香洲院区）","level":"三甲","addr":"珠海市香洲区康宁路79号","tel":"0756-2222569","note":"珠海核心三甲医院，24小时急诊救治完善","amap_nav":"https://uri.amap.com/search?keyword=%E7%8F%A0%E6%B5%B7%E5%B8%82%E4%BA%BA%E6%B0%91%E5%8C%BB%E9%99%A2&city=%E7%8F%A0%E6%B5%B7&callnative=1","lat":22.273395,"lng":113.575318},{"seg":"Day 16 / 21～24 · 广州","name":"中山大学附属第一医院（中山一院）","level":"三甲","addr":"广州市越秀区中山二路58号","tel":"020-87332200","note":"华南顶尖综合三甲，24小时急诊，距珠江新城约10～15分钟车程","amap_nav":"https://uri.amap.com/search?keyword=%E4%B8%AD%E5%B1%B1%E5%A4%A7%E5%AD%A6%E9%99%84%E5%B1%9E%E7%AC%AC%E4%B8%80%E5%8C%BB%E9%99%A2&city=%E5%B9%BF%E5%B7%9E&callnative=1","lat":23.126615,"lng":113.291579}];
const SCENIC_MAPS = {
  "大小洞天旅游区": {
    "id": "daxiaodongtian",
    "day": 1,
    "image": "assets/images/scenic-maps/daxiaodongtian.jpg",
    "url": "https://www.sanyapark.com/about/show.php?id=131",
    "note": "来源：大小洞天景区官网。具体道路和设施请以现场为准。"
  },
  "南山文化旅游区": {
    "id": "nanshan",
    "day": 2,
    "image": "assets/images/scenic-maps/nanshan.jpg",
    "url": "https://tour.369.me/hs/ns/",
    "note": "来源：第三方导览图网站，非已核实的现行官方图；路线和设施请以现场为准。"
  },
  "雷琼海口火山群世界地质公园": {
    "id": "volcano",
    "day": 14,
    "image": "assets/images/scenic-maps/volcano.jpg",
    "url": "http://geopark-leiqiong.com/menu/detail?id=464",
    "note": "来源：景区官网马鞍岭导游图，图片路径显示为2020年；路线和设施请以现场为准。"
  },
  "海南省博物馆（雨天备选）": {
    "id": "hainan-museum",
    "day": 14,
    "image": "assets/images/scenic-maps/hainan-museum.jpg",
    "url": "https://www.hainanmuseum.org/hnbwgcms/info/2852",
    "note": "来源：海南省博物馆官网，2019年中文手绘图；展厅和服务信息以馆方最新公告为准。此馆不是中国（海南）南海博物馆。"
  },
  "兴隆热带植物园": {
    "url": "https://huodong.ctrip.com/ottd-activity/dest/t14993748.html",
    "label": "查看携程手机导游介绍",
    "note": "携程页面介绍了包含园内地图的手机导游，但未能直接查看地图；页面提示通过微信小程序购买，能否使用及费用请以实际页面为准。"
  }
};
