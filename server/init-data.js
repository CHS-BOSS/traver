const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'redtour.db'));

const routeData = [
  {
    id: "route_01",
    title: "热血铸忠魂，革命启新程",
    color: "#C41E3A",
    cover_image: "https://p26-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/e5e9711327c54091aff58149e95de0a4~tplv-a9rns2rl98-image.image?lk3s=8e244e95&rcl=20260504000332B3A91B0BC69D2B3BFEA7&rrcfp=f06b921b&x-expires=1780416281&x-signature=womjBztiVll65ZjzH%2F%2FkAhhAz6k%3D",
    total_distance: "约5公里（含公交骑行）",
    estimated_time: "3-4小时",
    location_count: 3,
    character_count: 6,
    difficulty: 4,
    description: "本路线聚焦潮汕抗日英烈与早期革命先驱事迹，通过参观忠烈祠、杨石魂纪念馆和东征军革命史迹陈列馆，深入了解潮汕地区革命历史，缅怀革命先烈的英勇事迹。",
    locations: JSON.stringify([
      {
        id: "loc_01_01",
        name: "忠烈祠",
        type: "起点",
        nextLocation: "loc_01_02",
        transportMode: "公交",
        transportTime: "30分钟",
        background: "忠烈祠坐落于汕头市中山公园内，始建于1934年，是为纪念在抗日战争中牺牲的潮汕英烈而建。祠内供奉着数百位抗日英烈的牌位，记录着他们为民族独立和人民解放事业英勇献身的光辉事迹。这里是潮汕地区重要的爱国主义教育基地，承载着深厚的红色历史记忆。"
      },
      {
        id: "loc_01_02",
        name: "杨石魂纪念馆",
        type: "中间点",
        nextLocation: "loc_01_03",
        transportMode: "骑行",
        transportTime: "14分钟",
        background: "【剧情任务】地下交通员与革命史官需配对完成任务：交通员需要将收集到的情报安全传递给革命史官，在传递过程中需使用暗语和暗号。请两组人马相互配合，完成情报交接任务。"
      },
      {
        id: "loc_01_03",
        name: "东征军革命史迹陈列馆",
        type: "终点",
        transportMode: "",
        transportTime: "",
        background: "【任务】全体参与'红色问答'挑战，答对题目可获得红色研学印章！"
      }
    ]),
    characters: JSON.stringify([
      { id: "char_01_01", name: "抗日英烈后人", avatar: "👤", skill: "能够获取更多英烈事迹细节" },
      { id: "char_01_02", name: "青年学生革命者", avatar: "👤", skill: "擅长收集和分析情报" },
      { id: "char_01_03", name: "地下交通员", avatar: "👤", skill: "熟悉路线，可获得交通提示" },
      { id: "char_01_04", name: "东征军文职战士", avatar: "👤", skill: "了解军事历史背景" },
      { id: "char_01_05", name: "潮汕工农代表", avatar: "👤", skill: "擅长与当地群众交流" },
      { id: "char_01_06", name: "革命史官", avatar: "👤", skill: "能够解读历史文献" }
    ]),
    completed_count: 0
  },
  {
    id: "route_02",
    title: "东征燃星火，起义续征程",
    color: "#D4AF37",
    cover_image: "https://p26-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/86145ad404954bbda863a79132983ea5~tplv-a9rns2rl98-image.image?lk3s=8e244e95&rcl=20260504000332B3A91B0BC69D2B3BFEA7&rrcfp=f06b921b&x-expires=1780416278&x-signature=5xjt9%2FbfPbRzoevFlkGTomPMvPI%3D",
    total_distance: "约2.5公里（全程骑行+步行）",
    estimated_time: "4-5小时",
    location_count: 5,
    character_count: 8,
    difficulty: 3,
    description: "本路线以东征和南昌起义为主题，通过参观东征馆、同文学堂、桂园、起义纪念馆和小公园，重现革命先辈们在潮汕地区开展革命活动的历史场景，感受革命星火燎原之势。",
    locations: JSON.stringify([
      { id: "loc_02_01", name: "东征军革命史迹陈列馆", type: "起点", nextLocation: "loc_02_02", transportMode: "骑行", transportTime: "6分钟" },
      { id: "loc_02_02", name: "广东东江各属行政委员公署旧址（同文学堂）", type: "中间点", nextLocation: "loc_02_03", transportMode: "骑行", transportTime: "5分钟" },
      { id: "loc_02_03", name: "桂园旧址", type: "中间点", nextLocation: "loc_02_04", transportMode: "骑行", transportTime: "4分钟" },
      { id: "loc_02_04", name: "汕头市八一南昌起义纪念馆", type: "中间点", nextLocation: "loc_02_05", transportMode: "步行", transportTime: "5分钟" },
      { id: "loc_02_05", name: "小公园", type: "终点", transportMode: "", transportTime: "" }
    ]),
    characters: JSON.stringify([
      { id: "char_02_01", name: "东征军政治部干事", avatar: "👤", skill: "了解东征军政治工作" },
      { id: "char_02_02", name: "起义军通讯兵", avatar: "👤", skill: "擅长传递和解读军事命令" },
      { id: "char_02_03", name: "东江行政公署文员", avatar: "👤", skill: "熟悉政府运作流程" },
      { id: "char_02_04", name: "革命进步商人", avatar: "👤", skill: "擅长筹集资金和物资" },
      { id: "char_02_05", name: "青年地下党员", avatar: "👤", skill: "擅长隐蔽行动" },
      { id: "char_02_06", name: "桂园旧址守护人", avatar: "👤", skill: "了解桂园历史细节" },
      { id: "char_02_07", name: "工农运动骨干", avatar: "👤", skill: "擅长组织群众活动" },
      { id: "char_02_08", name: "红色战地记者", avatar: "👤", skill: "擅长记录和传播革命事迹" }
    ]),
    completed_count: 0
  },
  {
    id: "route_03",
    title: "隐秘传星火，古道续荣光",
    color: "#2E5A4C",
    cover_image: "https://p11-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/1c98bd9243814af887ec9ca239371b99~tplv-a9rns2rl98-image.image?lk3s=8e244e95&rcl=20260504000332B3A91B0BC69D2B3BFEA7&rrcfp=f06b921b&x-expires=1780416294&x-signature=fcwnzQSBqHcVzItoeGxpGFylN9g%3D",
    total_distance: "约2.5公里（步行+骑行）",
    estimated_time: "3-4小时",
    location_count: 4,
    character_count: 7,
    difficulty: 4,
    description: "本路线以隐秘的红色交通线为主题，通过参观小公园、交通线旧址、西堤公园和火车站，重现革命战争年代地下工作者冒着生命危险传递情报、护送革命同志的英勇事迹。",
    locations: JSON.stringify([
      { id: "loc_03_01", name: "小公园·镇邦街7号中法药房旧址", type: "起点", nextLocation: "loc_03_02", transportMode: "步行", transportTime: "3分钟" },
      { id: "loc_03_02", name: "中央红色交通线旧址", type: "中间点", nextLocation: "loc_03_03", transportMode: "骑行", transportTime: "4分钟" },
      { id: "loc_03_03", name: "西堤公园", type: "中间点", nextLocation: "loc_03_04", transportMode: "骑行/步行", transportTime: "15分钟/20分钟" },
      { id: "loc_03_04", name: "潮汕铁路汕头老火车站旧址", type: "终点", transportMode: "", transportTime: "" }
    ]),
    characters: JSON.stringify([
      { id: "char_03_01", name: "交通站站长", avatar: "👤", skill: "统筹协调各方资源" },
      { id: "char_03_02", name: "地下情报员", avatar: "👤", skill: "擅长收集和传递情报" },
      { id: "char_03_03", name: "交通线护送员", avatar: "👤", skill: "擅长安全护送人员" },
      { id: "char_03_04", name: "药房掩护人员", avatar: "👤", skill: "提供医疗支持和掩护" },
      { id: "char_03_05", name: "铁路工人革命者", avatar: "👤", skill: "熟悉铁路运输系统" },
      { id: "char_03_06", name: "码头进步工人", avatar: "👤", skill: "擅长水上交通和搬运" },
      { id: "char_03_07", name: "红色档案管理员", avatar: "👤", skill: "擅长整理和保护重要文件" }
    ]),
    completed_count: 0
  }
];

const insertRoute = db.prepare(`
  INSERT OR REPLACE INTO routes (id, title, color, cover_image, total_distance, estimated_time, location_count, character_count, difficulty, description, locations, characters, completed_count)
  VALUES (@id, @title, @color, @cover_image, @total_distance, @estimated_time, @location_count, @character_count, @difficulty, @description, @locations, @characters, @completed_count)
`);

for (const route of routeData) {
  insertRoute.run(route);
}

console.log('路线数据初始化完成！');
db.close();
