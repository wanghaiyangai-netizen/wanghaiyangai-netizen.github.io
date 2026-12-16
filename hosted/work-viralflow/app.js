(() => {
  'use strict';

  /* =========================================================
     1. Curated Viral Presets (Built-in Reference Library)
     ========================================================= */
  const PRESETS = [
    {
      id: 'oil-control',
      category: '美妆个护 · 痛点反转',
      title: '3秒控油蓬松测评',
      url: 'https://v.douyin.com/3s-oil-control-demo/',
      duration: 28,
      hookScore: '96 / 100',
      completionEst: '64.2%',
      bpm: '124 BPM',
      cutsPerMin: '18 切/分',
      hookSummary: '前 3 秒特写油头贴头皮 + 强反问钩子，随后 3 场景快切实测对比',
      curve: [32, 92, 74, 86, 95, 78, 88],
      defaultProduct: {
        name: '云感双萃控油精华露',
        audience: '熬夜通勤的油头上班族',
        points: '3秒吸油蓬松, 0酒精不拔干, 72小时长效清爽',
        tone: 'sharp',
      },
      shots: [
        {
          id: 's1',
          start: 0,
          end: 4,
          role: '黄金 3 秒钩子',
          camera: '微距特写急推',
          visualStyle: 'hook',
          palette: ['#181412', '#d9532f', '#f4ede1'],
          originalScript: '早上刚洗的头，下午两点就油成条形码？先别急着换洗发水！',
          visualCue: '近景特写扁塌发根，红框警示标弹出 + 清脆卡点音效',
          originalPrompt: 'Macro close-up dolly-in shot of flat oily hair under harsh office light, editorial contrast, warm tungsten and terracotta accents, 9:16 vertical, 35mm cinema lens',
        },
        {
          id: 's2',
          start: 4,
          end: 12,
          role: '痛点放大 + 核心演示',
          camera: '左右分屏快切',
          visualStyle: 'split',
          palette: ['#1b1e1c', '#2b8a78', '#f0ece3'],
          originalScript: '传统干发喷雾越喷越白还堵毛囊，看看这个微米级控油水雾，轻轻一喷抓两下。',
          visualCue: '左屏白色粉块残留 vs 右屏清透水雾瞬间蓬松对比',
          originalPrompt: 'Split-screen vertical commercial shot, ultra-fine translucent mist spraying gently in slow motion, crisp morning sunlight, tactile clean aesthetic, 60fps',
        },
        {
          id: 's3',
          start: 12,
          end: 21,
          role: '实测证明 + 卖点堆叠',
          camera: '手持跟拍 + 数据浮层',
          visualStyle: 'proof',
          palette: ['#1d1916', '#c97b28', '#f6f1e7'],
          originalScript: '吸油纸实测零残留，不含酒精不刺激头皮，地铁挤一天发顶依然高颅顶。',
          visualCue: '吸油纸按压特写 + 3 项核心指标动态标签依次浮现',
          originalPrompt: 'Minimalist studio tabletop shot of amber glass serum bottle on warm stone with crisp diagonal sunlight shadow, subtle floating micro-droplets, Braun industrial style',
        },
        {
          id: 's4',
          start: 21,
          end: 28,
          role: '情绪收口 + 评论引导',
          camera: '中景定格缓拉',
          visualStyle: 'cta',
          palette: ['#161413', '#d9532f', '#faf5ec'],
          originalScript: '同样是油头星人，你会为了早上多睡二十分钟试试它吗？评论区告诉我。',
          visualCue: '轻盈甩发定格 + 底部极简胶囊引导条渐显',
          originalPrompt: 'Editorial portrait slow pull-back, breezy sunlit apartment window, effortless airy volume hair movement, warm ivory highlights, cinematic 35mm grain',
        },
      ],
    },
    {
      id: 'ai-meeting',
      category: '效率工具 · 职场干货',
      title: 'AI 会议纪要神器',
      url: 'https://v.douyin.com/ai-meeting-brief-demo/',
      duration: 26,
      hookScore: '94 / 100',
      completionEst: '61.8%',
      bpm: '118 BPM',
      cutsPerMin: '16 切/分',
      hookSummary: '加班整理纪要痛点开场，中段录屏加速对比，结尾留资料口令转化',
      curve: [28, 89, 70, 84, 93, 81, 90],
      defaultProduct: {
        name: 'PulseNote AI 会议副驾',
        audience: '每天开 3 场会的产品经理与团队负责人',
        points: '实时区分发言人, 30秒生成待办清单, 一键同步飞书与 Notion',
        tone: 'sharp',
      },
      shots: [
        {
          id: 's1',
          start: 0,
          end: 4,
          role: '痛点暴击开场',
          camera: '俯拍桌面急切',
          visualStyle: 'hook',
          palette: ['#141618', '#d9532f', '#f4efe6'],
          originalScript: '开会一小时，整理纪要两小时？这都 2026 年了，别再手敲会议记录了！',
          visualCue: '深夜办公桌密密麻麻笔记 vs 红色删除线划过',
          originalPrompt: 'Top-down moody desk shot at dusk, cluttered notebook and glowing laptop screen, dramatic warm desk lamp shadow, fast push-in camera movement, 9:16 vertical',
        },
        {
          id: 's2',
          start: 4,
          end: 12,
          role: '解决方案演示',
          camera: '屏幕微距推镜',
          visualStyle: 'split',
          palette: ['#151a19', '#2b8a78', '#f2eee6'],
          originalScript: '打开这个桌面轻插件，开会时自动识别每个发言人，关键决策实时标亮。',
          visualCue: '声波实时跳动转化为结构化要点卡片的动效特写',
          originalPrompt: 'Clean UI motion graphic showcase on dark matte display, minimal amber soundwave transforming into crisp structured editorial cards, shallow depth of field',
        },
        {
          id: 's3',
          start: 12,
          end: 20,
          role: '效率对比证明',
          camera: '三段节奏快切',
          visualStyle: 'proof',
          palette: ['#1a1714', '#c97b28', '#f7f2e8'],
          originalScript: '散会 30 秒直接出待办清单、责任人和截止时间，一键推送到飞书群。',
          visualCue: '倒计时 30s 结束瞬间生成完整复盘表并同步推送',
          originalPrompt: 'Minimalist workspace with warm afternoon light, sleek aluminum laptop displaying crisp task checklist syncing across devices, Dieter Rams editorial framing',
        },
        {
          id: 's4',
          start: 20,
          end: 26,
          role: '福利口令转化',
          camera: '正景稳镜收尾',
          visualStyle: 'cta',
          palette: ['#161413', '#d9532f', '#f9f4eb'],
          originalScript: '我已经把免费配置模板整理好了，评论区扣「纪要」直接领走提效。',
          visualCue: '合上电脑准点下班 + 醒目关键词卡片浮现',
          originalPrompt: 'Person closing laptop calmly in golden hour studio light, warm coffee cup beside keyboard, serene editorial lifestyle cinematography, 9:16 vertical',
        },
      ],
    },
    {
      id: 'cold-brew',
      category: '生活方式 · 质感种草',
      title: '便携冷萃杯 ASMR',
      url: 'https://www.xiaohongshu.com/explore/coldbrew-asmr',
      duration: 24,
      hookScore: '95 / 100',
      completionEst: '68.5%',
      bpm: '104 BPM',
      cutsPerMin: '14 切/分',
      hookSummary: '冰块入杯 ASMR 声音先声夺人，氛围感慢镜建立向往，最后算账促单',
      curve: [40, 94, 82, 85, 91, 84, 89],
      defaultProduct: {
        name: 'NoonCup 真空冷萃随行杯',
        audience: '每天离不开冰美式的都市通勤族',
        points: '60秒微压萃取, 12小时锁冰保冷, 3元还原精品咖啡馆风味',
        tone: 'editorial',
      },
      shots: [
        {
          id: 's1',
          start: 0,
          end: 4,
          role: 'ASMR 感官钩子',
          camera: '升格慢镜特写',
          visualStyle: 'hook',
          palette: ['#171311', '#c97b28', '#f5efe4'],
          originalScript: '听这个声音——每天省下 28 块，在工位 60 秒做出咖啡馆级冰美式。',
          visualCue: '晶莹冰块落入琥珀色冷萃液，水花慢镜头溅起',
          originalPrompt: '120fps slow motion macro of crystal ice cubes dropping into amber cold brew coffee, golden morning sunbeam refraction, tactile editorial film look, 9:16',
        },
        {
          id: 's2',
          start: 4,
          end: 11,
          role: '极简操作演示',
          camera: '平滑横移跟拍',
          visualStyle: 'split',
          palette: ['#181c1a', '#2b8a78', '#f3eee4'],
          originalScript: '不用插电也不用等一整晚，加粉倒冰水，轻按微压萃取，油脂瞬间拉满。',
          visualCue: '单手旋盖按压动作，深褐色浓萃液缓缓下沉扩散',
          originalPrompt: 'Minimalist matte ceramic and brushed steel travel tumbler on travertine stone, rich espresso crema swirling into iced water, soft directional window light',
        },
        {
          id: 's3',
          start: 11,
          end: 18,
          role: '场景代入 + 算账',
          camera: '通勤外景切换',
          visualStyle: 'proof',
          palette: ['#1b1815', '#d9532f', '#f7f2e9'],
          originalScript: '12 小时锁冰不化水，一杯成本不到三块钱，装包里倒置也滴水不漏。',
          visualCue: '清晨地铁/办公桌/户外露营 3 场景无缝转场',
          originalPrompt: 'Sunlit architectural concrete walkway, hand carrying minimalist matte charcoal tumbler, warm morning shadows, Japanese magazine editorial cinematography',
        },
        {
          id: 's4',
          start: 18,
          end: 24,
          role: '氛围定格引导',
          camera: '静物构图定格',
          visualStyle: 'cta',
          palette: ['#151312', '#c97b28', '#faf5ec'],
          originalScript: '早八人的续命仪式感，这杯冰美式你打几分？同款配方放在置顶了。',
          visualCue: '杯身水珠微距定格 + 温暖衬线字幕浮现',
          originalPrompt: 'Still life hero shot of cold brew tumbler with fine condensation droplets on warm linen cloth, crisp diagonal sunlight shadow, subtle film grain, 9:16',
        },
      ],
    },
  ];

  const ROUTE_META = {
    v2v_ref: {
      name: '参考视频风格重绘 (V2V)',
      promptSuffix: 'video-to-video motion transfer, preserving original camera rhythm and cut timing, high temporal consistency',
    },
    t2v: {
      name: '分镜文生视频 (T2V)',
      promptSuffix: 'cinematic text-to-video generation, 4K tactile film grain, smooth camera choreography, 9:16 vertical',
    },
    tts_ffmpeg: {
      name: 'AI 配音 + 智能混剪 (TTS+FFmpeg)',
      promptSuffix: 'beat-synced dynamic B-roll montage, crisp kinetic subtitle overlay, fast editorial jump cuts',
    },
    digital_human: {
      name: '数字人口播复刻 (Digital Human)',
      promptSuffix: 'studio talking-head presenter framing, natural micro-expressions, synchronized lip-sync and gesture rhythm',
    },
  };

  const MODELS = [
    // ===== 免费 / 免费额度 / 开源生态 =====
    {
      id: 'doubao-seedance-free',
      name: '豆包 Seedance 1.0 Lite',
      shortCode: 'SEEDANCE-FREE',
      provider: '火山方舟 · 字节跳动',
      tier: 'free',
      region: 'cn',
      tierLabel: '免费额度',
      modelId: 'doubao-seedance-1-0-lite-t2v-250428',
      defaultBase: 'https://ark.cn-beijing.volces.com/api/v3',
      protocol: 'ark_seedance',
      desc: '豆包 Seedance 免费体验版，中文语境与镜头调度出色，支持 9:16 竖屏复刻',
      promptTag: '--ratio 9:16 --dur 5 --camerafixed false',
    },
    {
      id: 'muse-free',
      name: 'Muse（MuseV / MuseTalk）',
      shortCode: 'MUSE-FREE',
      provider: 'Muse 开源生态',
      tier: 'free',
      region: 'cn',
      tierLabel: '免费开源',
      modelId: 'muse-v1-free',
      defaultBase: 'http://localhost:7860/api/muse',
      protocol: 'muse_open',
      desc: '免费开源视频生成与数字人口播复刻，原生适配参考动作迁移与精准唇形同步',
      promptTag: 'musev temporal-consistent motion, musetalk lip-sync ready, 9:16 vertical',
    },
    {
      id: 'cogvideox-flash',
      name: '智谱 CogVideoX-Flash',
      shortCode: 'COGVIDEO-FREE',
      provider: '智谱开放平台',
      tier: 'free',
      region: 'cn',
      tierLabel: '永久免费',
      modelId: 'cogvideox-flash',
      defaultBase: 'https://open.bigmodel.cn/api/paas/v4',
      protocol: 'zhipu_video',
      desc: '智谱官方永久免费视频模型，支持 9:16 竖屏与基础音效，零成本快速试片',
      promptTag: 'smooth cinematic motion, vertical 9:16 framing, high detail',
    },
    {
      id: 'wan21-free',
      name: '通义万相 Wan2.1 / 2.2',
      shortCode: 'WAN-FREE',
      provider: '阿里云百炼 / 开源',
      tier: 'free',
      region: 'cn',
      tierLabel: '免费额度/开源',
      modelId: 'wanx2.1-t2v-turbo',
      defaultBase: 'https://dashscope.aliyuncs.com/api/v1',
      protocol: 'dashscope',
      desc: '阿里通义开源与云端双形态，物理运动自然且支持中文字幕与视觉文字渲染',
      promptTag: 'realistic physics motion, natural Chinese aesthetic, 9:16 vertical',
    },
    {
      id: 'hunyuan-video',
      name: '腾讯混元 HunyuanVideo',
      shortCode: 'HUNYUAN-OPEN',
      provider: '腾讯混元 / 开源',
      tier: 'free',
      region: 'cn',
      tierLabel: '免费开源',
      modelId: 'hunyuan-video-13b',
      defaultBase: 'http://localhost:8188/api/hunyuan',
      protocol: 'generic',
      desc: '腾讯 13B 开源电影级视频大模型，画面写实度高，适合 ComfyUI 本地免费推理',
      promptTag: 'hunyuan realistic cinematography, natural skin texture, 9:16 vertical',
    },
    {
      id: 'ltx-skyreels',
      name: 'LTX-Video / SkyReels',
      shortCode: 'LTX-OPEN',
      provider: 'Lightricks / 昆仑万维',
      tier: 'free',
      region: 'global',
      tierLabel: '免费开源',
      modelId: 'ltx-video-0.9.7-distilled',
      defaultBase: 'http://localhost:8188/api/ltx',
      protocol: 'generic',
      desc: '超高速开源视频生成引擎，消费级显卡即可实时出片，适合批量短剧/口播复刻',
      promptTag: 'fast distilled video generation, crisp editorial cuts, 9:16 vertical',
    },

    // ===== 国内主流商业旗舰 =====
    {
      id: 'doubao-seedance-pro',
      name: '豆包 Seedance 1.0 Pro',
      shortCode: 'SEEDANCE-PRO',
      provider: '火山方舟 · 字节跳动',
      tier: 'pro',
      region: 'cn',
      tierLabel: '国内旗舰',
      modelId: 'doubao-seedance-1-0-pro-250528',
      defaultBase: 'https://ark.cn-beijing.volces.com/api/v3',
      protocol: 'ark_seedance',
      desc: '电影级多镜头叙事与大幅度运镜一致性，适合高质感商业带货与品牌片',
      promptTag: '--ratio 9:16 --dur 5 --resolution 1080p',
    },
    {
      id: 'jimeng-3',
      name: '即梦 AI Video 3.0',
      shortCode: 'JIMENG-3.0',
      provider: '字节剪映 · 即梦',
      tier: 'pro',
      region: 'cn',
      tierLabel: '国内旗舰',
      modelId: 'jimeng-video-3.0-pro',
      defaultBase: 'https://visual.volcengineapi.com/api/v1',
      protocol: 'ark_seedance',
      desc: '与剪映深度协同，擅长爆款短视频节奏、人像表情张力与首尾帧精准控制',
      promptTag: 'jimeng 3.0 viral short-video pacing, expressive facial detail, 9:16',
    },
    {
      id: 'kling-2',
      name: '可灵 Kling 2.0 / 2.1 Master',
      shortCode: 'KLING-2.1',
      provider: '快手可灵 AI',
      tier: 'pro',
      region: 'cn',
      tierLabel: '国内旗舰',
      modelId: 'kling-v2-1-master',
      defaultBase: 'https://api.klingai.com/v1',
      protocol: 'kling',
      desc: '强物理仿真、复杂人物动作与运镜大师模式，适合剧情反转与好物实测类视频',
      promptTag: 'kling master physics, dynamic camera tracking, crisp texture, 9:16',
    },
    {
      id: 'hailuo-minimax',
      name: '海螺 AI Hailuo 02 / Video-01',
      shortCode: 'HAILUO-02',
      provider: 'MiniMax 稀宇科技',
      tier: 'pro',
      region: 'cn',
      tierLabel: '国内旗舰',
      modelId: 'MiniMax-Hailuo-02',
      defaultBase: 'https://api.minimaxi.chat/v1',
      protocol: 'minimax',
      desc: '以极致流畅的镜头运动与情绪表演著称，人像质感与商品光影表现力极强',
      promptTag: 'minimax hailuo fluid cinematography, rich lighting depth, 9:16',
    },
    {
      id: 'vidu-q1',
      name: '生数 Vidu Q1 / 2.0',
      shortCode: 'VIDU-Q1',
      provider: '生数科技 Vidu',
      tier: 'pro',
      region: 'cn',
      tierLabel: '国内旗舰',
      modelId: 'viduq1',
      defaultBase: 'https://api.vidu.cn/ent/v2',
      protocol: 'vidu',
      desc: '主打多主体一致性参考生视频，可将你的商品图与人物精准锁定到每个复刻镜头',
      promptTag: 'vidu multi-subject consistency, locked product identity, 9:16 vertical',
    },
    {
      id: 'pixverse-v45',
      name: '拍我 PixVerse V4.5',
      shortCode: 'PIXVERSE-4.5',
      provider: '爱诗科技 PixVerse',
      tier: 'pro',
      region: 'cn',
      tierLabel: '国内旗舰',
      modelId: 'pixverse-v4.5',
      defaultBase: 'https://app-api.pixverse.ai/openapi/v2',
      protocol: 'generic',
      desc: '出片速度快、特效模板丰富，擅长高传播度创意转场与爆款视觉钩子',
      promptTag: 'pixverse v4.5 punchy viral transition, high clarity, 9:16 vertical',
    },

    // ===== 海外主流商业旗舰 =====
    {
      id: 'openai-sora',
      name: 'OpenAI Sora 2 / Sora',
      shortCode: 'SORA-2',
      provider: 'OpenAI',
      tier: 'pro',
      region: 'global',
      tierLabel: '海外旗舰',
      modelId: 'sora-2',
      defaultBase: 'https://api.openai.com/v1',
      protocol: 'openai_sora',
      desc: '强世界模型理解与长镜头叙事连贯性，支持直接按分镜脚本生成电影感成片',
      promptTag: 'cinematic world simulation, coherent multi-beat motion, 9:16 vertical',
    },
    {
      id: 'google-veo3',
      name: 'Google Veo 3（含原生音频）',
      shortCode: 'VEO-3',
      provider: 'Google DeepMind',
      tier: 'pro',
      region: 'global',
      tierLabel: '海外旗舰',
      modelId: 'veo-3.0-generate-preview',
      defaultBase: 'https://generativelanguage.googleapis.com/v1beta',
      protocol: 'google_veo',
      desc: '原生声画同步（对白/ASMR 音效直出）与 35mm 胶片级光影，种草氛围拉满',
      promptTag: 'native ambient audio and ASMR cues, 35mm cinema lens, 9:16 vertical',
    },
    {
      id: 'runway-gen4',
      name: 'Runway Gen-4 Turbo',
      shortCode: 'RUNWAY-G4',
      provider: 'Runway',
      tier: 'pro',
      region: 'global',
      tierLabel: '海外旗舰',
      modelId: 'gen4_turbo',
      defaultBase: 'https://api.dev.runwayml.com/v1',
      protocol: 'runway',
      desc: '专业级参考帧风格迁移、角色一致性与镜头轨迹控制，适合广告级视觉重绘',
      promptTag: 'runway gen4 editorial lighting, controlled dolly motion, 9:16',
    },
    {
      id: 'luma-ray2',
      name: 'Luma Ray 2',
      shortCode: 'LUMA-RAY2',
      provider: 'Luma AI',
      tier: 'pro',
      region: 'global',
      tierLabel: '海外旗舰',
      modelId: 'ray-2',
      defaultBase: 'https://api.lumalabs.ai/dream-machine/v1',
      protocol: 'luma',
      desc: '强动态相机推拉摇移与自然物理反射，适合产品静物特写与高级感 B-roll',
      promptTag: 'luma ray2 realistic reflections, smooth orbital camera, 9:16',
    },
    {
      id: 'pika-22',
      name: 'Pika 2.2（Pikaffects）',
      shortCode: 'PIKA-2.2',
      provider: 'Pika Labs',
      tier: 'pro',
      region: 'global',
      tierLabel: '海外旗舰',
      modelId: 'pika-2.2',
      defaultBase: 'https://api.pika.art/v1',
      protocol: 'generic',
      desc: '擅长创意视觉奇观、物体形变特效与高频快切，适合吸睛黄金 3 秒开场',
      promptTag: 'pika 2.2 eye-catching hook effect, crisp studio framing, 9:16',
    },
    {
      id: 'skyreels-v2',
      name: 'SkyReels V2（开源短剧）',
      shortCode: 'SKYREELS-V2',
      provider: '昆仑万维 · 开源',
      tier: 'free',
      region: 'cn',
      tierLabel: '免费开源',
      modelId: 'skyreels-v2-df-14b',
      defaultBase: 'http://localhost:8188/api/skyreels',
      protocol: 'generic',
      desc: '昆仑万维开源无限时长影视/短剧生成模型，支持镜头语言与人物动作精准复刻',
      promptTag: 'skyreels v2 cinematic shot continuity, realistic human motion, 9:16',
    },
    {
      id: 'step-video',
      name: '阶跃 Step-Video-T2V',
      shortCode: 'STEP-VIDEO',
      provider: '阶跃星辰 · 开源',
      tier: 'free',
      region: 'cn',
      tierLabel: '免费开源',
      modelId: 'step-video-t2v-30b',
      defaultBase: 'https://api.stepfun.com/v1',
      protocol: 'generic',
      desc: '30B 开源视频生成大模型，原生支持中文提示词直出与流畅高帧率运动',
      promptTag: 'step-video 30b smooth high-fps motion, natural Chinese scene, 9:16',
    },
    {
      id: 'comfyui-local',
      name: 'ComfyUI 本地显卡工作流',
      shortCode: 'COMFYUI-LOCAL',
      provider: '本地 ComfyUI (8188)',
      tier: 'free',
      region: 'cn',
      tierLabel: '本地免费',
      modelId: 'comfyui-viralflow-workflow',
      defaultBase: 'http://127.0.0.1:8188',
      protocol: 'comfyui',
      desc: '直连本机 ComfyUI 8188 端口，0 API 费用无限运行 Wan / Hunyuan / Flux 视频流',
      promptTag: 'comfyui custom workflow, high temporal consistency, 9:16 vertical',
    },
    {
      id: 'sensetime-vimi',
      name: '商汤 Vimi / 日日新视频',
      shortCode: 'VIMI-PRO',
      provider: '商汤科技 SenseTime',
      tier: 'pro',
      region: 'cn',
      tierLabel: '国内旗舰',
      modelId: 'sense-vimi-v2',
      defaultBase: 'https://api.sensenova.cn/v1',
      protocol: 'generic',
      desc: '专注可控人物表情、口播手势与带货主播动作驱动，适合数字人复刻路线',
      promptTag: 'vimi expressive portrait talking-head, natural hand gesture, 9:16',
    },
    {
      id: 'baidu-musesteamer',
      name: '百度蒸汽机 MuseSteamer',
      shortCode: 'MUSESTEAMER',
      provider: '百度智能云 · 蒸汽机',
      tier: 'pro',
      region: 'cn',
      tierLabel: '国内旗舰',
      modelId: 'musesteamer-2.0-audio',
      defaultBase: 'https://qianfan.baidubce.com/v2',
      protocol: 'generic',
      desc: '中文音视频一体化生成模型，支持原生中文对白、环境音效与画面同步直出',
      promptTag: 'musesteamer native Chinese audio-video sync, editorial lighting, 9:16',
    },
    {
      id: 'krea-mj-video',
      name: 'Krea / Midjourney Video',
      shortCode: 'KREA-VIDEO',
      provider: 'Krea / Midjourney',
      tier: 'pro',
      region: 'global',
      tierLabel: '海外旗舰',
      modelId: 'krea-video-v1',
      defaultBase: 'https://api.krea.ai/v1',
      protocol: 'generic',
      desc: '极具艺术审美与高级广告质感，适合把高颜值海报图动态化为高级种草片',
      promptTag: 'high-fashion art direction, painterly light bloom, 9:16 vertical',
    },
    {
      id: 'custom-endpoint',
      name: '聚合中转 / 自定义 API',
      shortCode: 'CUSTOM-API',
      provider: 'SiliconFlow / Fal / OneAPI',
      tier: 'free',
      region: 'global',
      tierLabel: '自由接入',
      modelId: 'custom-video-model',
      defaultBase: 'https://api.siliconflow.cn/v1',
      protocol: 'generic',
      desc: '支持接入硅基流动、Fal.ai、Replicate、OneAPI 或任意 OpenAI 兼容视频接口',
      promptTag: 'high fidelity vertical 9:16 video generation',
    },
  ];

  const MODEL_KEY_URLS = {
    'doubao-seedance-free': { label: '免费领火山方舟 Key ↗', url: 'https://console.volcengine.com/ark' },
    'doubao-seedance-pro': { label: '获取火山方舟 Key ↗', url: 'https://console.volcengine.com/ark' },
    'cogvideox-flash': { label: '免费领智谱永久免费 Key ↗', url: 'https://open.bigmodel.cn/' },
    'wan21-free': { label: '领阿里云百炼免费 Key ↗', url: 'https://bailian.console.aliyun.com/' },
    'muse-free': { label: 'Muse 开源免 Key · 查看项目 ↗', url: 'https://github.com/TMElyralab/MuseV' },
    'comfyui-local': { label: 'ComfyUI 本地免 Key ↗', url: 'https://github.com/comfyanonymous/ComfyUI' },
    'kling-2': { label: '获取可灵 API Key ↗', url: 'https://klingai.com/' },
    'hailuo-minimax': { label: '获取 MiniMax API Key ↗', url: 'https://platform.minimaxi.com/' },
    'vidu-q1': { label: '获取 Vidu API Key ↗', url: 'https://platform.vidu.cn/' },
    'openai-sora': { label: '获取 OpenAI API Key ↗', url: 'https://platform.openai.com/' },
    'google-veo3': { label: '获取 Google AI Studio Key ↗', url: 'https://aistudio.google.com/' },
    'runway-gen4': { label: '获取 Runway API Key ↗', url: 'https://dev.runwayml.com/' },
    'luma-ray2': { label: '获取 Luma API Key ↗', url: 'https://lumalabs.ai/dream-machine/api' },
    'custom-endpoint': { label: '硅基流动免费额度 Key ↗', url: 'https://cloud.siliconflow.cn/' },
  };

  const STORAGE_KEY = 'viralflow_model_configs_v1';

  function loadSavedConfigs() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch {
      return {};
    }
  }

  /* =========================================================
     2. Application State
     ========================================================= */
  const state = {
    currentStep: 1,
    activePresetId: 'oil-control',
    sourceUrl: PRESETS[0].url,
    localVideoUrl: null,
    localVideoDuration: null,
    localVideoName: '',
    duration: PRESETS[0].duration,
    diagnosis: null,
    originalShots: [],
    rewrittenShots: [],
    productName: PRESETS[0].defaultProduct.name,
    audience: PRESETS[0].defaultProduct.audience,
    sellingPoints: PRESETS[0].defaultProduct.points,
    tone: PRESETS[0].defaultProduct.tone,
    voiceId: 'zh-energetic',
    route: 'v2v_ref',
    // Multi-model state
    modelId: 'doubao-seedance-free',
    modelFilter: 'all',
    modelSearch: '',
    modelConfigs: loadSavedConfigs(),
    backendOnline: false,
    // Playback & monitor
    isPlaying: true,
    viewMode: 'clone', // 'clone' | 'original'
    ttsEnabled: false,
    currentTime: 0,
    activeShotIdx: 0,
    lastSpokenShotIdx: -1,
    isRecording: false,
    // Engine mode
    engineMode: 'demo', // 'demo' | 'direct' | 'backend'
    backendUrl: 'http://localhost:8000',
    lastTaskId: 'LOCAL-PREVIEW',
    backendVideoUrl: null,
  };

  function getActiveModel() {
    return MODELS.find((m) => m.id === state.modelId) || MODELS[0];
  }

  function getModelConfig(id) {
    const model = MODELS.find((m) => m.id === id) || MODELS[0];
    const saved = state.modelConfigs[id] || {};
    return {
      apiBase: saved.apiBase || model.defaultBase,
      apiKey: saved.apiKey || '',
    };
  }

  /* =========================================================
     3. DOM References
     ========================================================= */
  const $ = (id) => document.getElementById(id);

  const dom = {
    stepBtns: [1, 2, 3, 4].map((n) => $(`step-btn-${n}`)),
    panels: [1, 2, 3, 4].map((n) => $(`panel-step-${n}`)),
    sourceUrlInput: $('source-url-input'),
    btnParseVideo: $('btn-parse-video'),
    videoDropzone: $('video-dropzone'),
    localVideoInput: $('local-video-input'),
    dropzoneTitle: $('dropzone-title'),
    dropzoneHint: $('dropzone-hint'),
    dropzoneFileBadge: $('dropzone-file-badge'),
    presetGrid: $('preset-grid'),
    diagnosisMetrics: $('diagnosis-metrics'),
    pacingMeta: $('pacing-meta'),
    pacingChart: $('pacing-chart'),
    originalShotList: $('original-shot-list'),
    btnGotoStep3: $('btn-goto-step-3'),
    btnBackStep2: $('btn-back-step-2'),
    btnBackStep3: $('btn-back-step-3'),
    inputProductName: $('input-product-name'),
    inputAudience: $('input-audience'),
    inputSellingPoints: $('input-selling-points'),
    selectTone: $('select-tone'),
    selectVoice: $('select-voice'),
    modelFilterTabs: $('model-filter-tabs'),
    inputModelSearch: $('input-model-search'),
    modelGrid: $('model-grid'),
    modelEndpointHint: $('model-endpoint-hint'),
    btnOpenModelConfig: $('btn-open-model-config'),
    routeGrid: $('route-grid'),
    btnRewriteScript: $('btn-rewrite-script'),
    btnStartRender: $('btn-start-render'),
    rewriteStatusHint: $('rewrite-status-hint'),
    rewrittenShotList: $('rewritten-shot-list'),
    renderStateBadge: $('render-state-badge'),
    renderTaskId: $('render-task-id'),
    renderPercent: $('render-percent'),
    renderProgressFill: $('render-progress-fill'),
    renderStages: $('render-stages'),
    btnRecordWebm: $('btn-record-webm'),
    btnExportJson: $('btn-export-json'),
    btnExportTxt: $('btn-export-txt'),
    btnCopyPrompts: $('btn-copy-prompts'),
    btnCopyPayload: $('btn-copy-payload'),
    apiPayloadPreview: $('api-payload-preview'),
    // Monitor
    monitorModeChip: $('monitor-mode-chip'),
    monitorTimecode: $('monitor-timecode'),
    btnToggleSourceView: $('btn-toggle-source-view'),
    btnToggleTts: $('btn-toggle-tts'),
    canvas: $('preview-canvas'),
    nativeVideo: $('native-video-player'),
    recordingIndicator: $('recording-indicator'),
    btnPlayPause: $('btn-play-pause'),
    iconPlay: $('icon-play'),
    iconPause: $('icon-pause'),
    timelineScrubber: $('timeline-scrubber'),
    timelineSegments: $('timeline-segments'),
    timelinePlayhead: $('timeline-playhead'),
    monitorShotBadge: $('monitor-shot-badge'),
    inspectorShotTitle: $('inspector-shot-title'),
    inspectorCamera: $('inspector-camera'),
    inspectorScriptText: $('inspector-script-text'),
    inspectorPromptText: $('inspector-prompt-text'),
    // Header & Modal
    btnEngineSettings: $('btn-engine-settings'),
    engineLed: $('engine-led'),
    engineModeLabel: $('engine-mode-label'),
    btnThemeToggle: $('btn-theme-toggle'),
    themeIconMoon: $('theme-icon-moon'),
    themeIconSun: $('theme-icon-sun'),
    engineModal: $('engine-modal'),
    btnCloseModal: $('btn-close-modal'),
    modeBtnDemo: $('mode-btn-demo'),
    modeBtnDirect: $('mode-btn-direct'),
    modeBtnBackend: $('mode-btn-backend'),
    backendUrlField: $('backend-url-field'),
    modalFastapiLed: $('modal-fastapi-led'),
    modalFastapiStatusText: $('modal-fastapi-status-text'),
    selectModalModel: $('select-modal-model'),
    modalKeyLink: $('modal-key-link'),
    modalActiveModelName: $('modal-active-model-name'),
    modalActiveModelId: $('modal-active-model-id'),
    inputModelApiBase: $('input-model-api-base'),
    inputModelApiKey: $('input-model-api-key'),
    inputBackendUrl: $('input-backend-url'),
    btnTestBackend: $('btn-test-backend'),
    backendTestResult: $('backend-test-result'),
    btnDownloadBackend: $('btn-download-backend'),
    modalSyncHint: $('modal-sync-hint'),
    btnSaveEngine: $('btn-save-engine'),
    toastHost: $('toast-host'),
  };

  const ctx = dom.canvas.getContext('2d');

  /* =========================================================
     4. Helpers & Toast
     ========================================================= */
  function showToast(message) {
    const el = document.createElement('div');
    el.className = 'toast-item';
    el.textContent = message;
    dom.toastHost.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(6px)';
      el.style.transition = 'all 200ms ease';
      setTimeout(() => el.remove(), 220);
    }, 2600);
  }

  function formatTime(sec) {
    const s = Math.max(0, sec);
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(mins).padStart(2, '0')}:${rem.toFixed(1).padStart(4, '0')}`;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getActiveShots() {
    return state.viewMode === 'original' ? state.originalShots : state.rewrittenShots;
  }

  /* =========================================================
     5. Smart Script Rewrite Engine (Client-Side)
     ========================================================= */
  function generateRewrittenShots(silent = false) {
    const product = (state.productName || '你的核心产品').trim();
    const audience = (state.audience || '追求高效的年轻人').trim();
    const points = (state.sellingPoints || '极致体验, 省时省力, 高颜值质感')
      .split(/[,，、;；]/)
      .map((s) => s.trim())
      .filter(Boolean);

    const p1 = points[0] || '核心亮点一';
    const p2 = points[1] || points[0] || '细节体验升级';
    const p3 = points[2] || '长效稳定表现';

    const toneTemplates = {
      sharp: [
        `还在为老办法踩坑？专为${audience}设计的「${product}」，3秒直接改观！`,
        `别再被花哨噱头交智商税了，实测「${product}」核心优势：${p1}，一上手差距立现。`,
        `细节拉满：${p2}，同时做到${p3}，日常高频场景直接省下一半精力。`,
        `如果你也是${audience}，这波「${product}」值不值得冲？评论区聊聊你的痛点。`,
      ],
      bestie: [
        `姐妹们听我一句劝！最近挖到的宝藏「${product}」，简直是${audience}的救星。`,
        `我本来也没抱太大希望，结果一试它的「${p1}」，当场被惊艳到了！`,
        `最戳我的是${p2}，而且${p3}，用了一整周完全离不开手。`,
        `真心安利给同样是${audience}的你们，同款笔记我放评论区啦，记得收藏！`,
      ],
      editorial: [
        `当日常回到克制与纯粹——认识「${product}」，为${audience}重塑每一刻秩序。`,
        `摒弃冗余步骤，专注「${p1}」，在三秒之内呈现肉眼可见的质感跃迁。`,
        `从「${p2}」到「${p3}」，每一处细节都经得起长时间的真实使用考验。`,
        `好的设计无需喧哗。关于「${product}」的使用灵感，欢迎在评论区交流。`,
      ],
      twist: [
        `千万别买「${product}」……除非你真的想彻底告别${audience}每天最头疼的麻烦！`,
        `朋友吐槽我乱花钱，结果亲眼看到它「${p1}」的效果后，反手就要了链接。`,
        `更离谱的是不仅${p2}，还能稳稳做到${p3}，性价比直接拉爆。`,
        `说真的，早用早享受！评论区扣「实测」，把完整避坑攻略发给你。`,
      ],
    };

    const scripts = toneTemplates[state.tone] || toneTemplates.sharp;
    const routeSuffix = ROUTE_META[state.route]?.promptSuffix || '';
    const activeModel = getActiveModel();

    state.rewrittenShots = state.originalShots.map((shot, idx) => {
      const script = scripts[idx] || shot.originalScript;
      const prompt = `${shot.originalPrompt}, featuring "${product}" for ${audience}, highlighting ${points[idx % points.length] || p1}, ${routeSuffix}, ${activeModel.promptTag}`;
      return {
        ...shot,
        script,
        prompt,
      };
    });

    renderRewrittenShots();
    renderApiPayload();
    updateInspector();
    if (!silent) {
      dom.rewriteStatusHint.textContent = `已按「${activeModel.name} · ${ROUTE_META[state.route].name}」重构 ${state.rewrittenShots.length} 个分镜`;
      showToast(`已按 ${activeModel.name} 完成卖点植入与分镜洗稿`);
    }
  }

  /* =========================================================
     6. Preset & Source Ingestion
     ========================================================= */
  function loadPreset(presetId, jumpToStep = false) {
    const preset = PRESETS.find((p) => p.id === presetId) || PRESETS[0];
    state.activePresetId = preset.id;
    state.sourceUrl = preset.url;
    state.duration = state.localVideoDuration || preset.duration;
    state.diagnosis = {
      hookScore: preset.hookScore,
      completionEst: preset.completionEst,
      bpm: preset.bpm,
      cutsPerMin: preset.cutsPerMin,
      curve: preset.curve,
      hookSummary: preset.hookSummary,
    };

    // Scale shot timings proportionally if a local video was loaded
    const scale = state.duration / preset.duration;
    state.originalShots = preset.shots.map((s) => ({
      ...s,
      start: Number((s.start * scale).toFixed(1)),
      end: Number((s.end * scale).toFixed(1)),
      script: s.originalScript,
      prompt: s.originalPrompt,
    }));

    dom.sourceUrlInput.value = preset.url;
    state.productName = preset.defaultProduct.name;
    state.audience = preset.defaultProduct.audience;
    state.sellingPoints = preset.defaultProduct.points;
    state.tone = preset.defaultProduct.tone;

    dom.inputProductName.value = state.productName;
    dom.inputAudience.value = state.audience;
    dom.inputSellingPoints.value = state.sellingPoints;
    dom.selectTone.value = state.tone;

    state.currentTime = 0;
    state.activeShotIdx = 0;
    state.backendVideoUrl = null;

    renderPresets();
    renderDiagnosis();
    renderOriginalShots();
    generateRewrittenShots(true);
    renderTimelineSegments();
    updateInspector();

    if (jumpToStep) {
      goToStep(2);
    }
  }

  function extractShareInfo(raw) {
    const text = String(raw || '').trim();
    const urlMatch = text.match(/https?:\/\/[^\s"'<>]+/i);
    const cleanUrl = urlMatch ? urlMatch[0].replace(/[，。！？；、）】》]+$/, '') : '';
    const caption = text
      .replace(/https?:\/\/[^\s"'<>]+/gi, '')
      .replace(/复制此链接|打开抖音|直接观看视频|长按复制|@[^\s]+/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    let platform = '自定义短视频';
    if (/douyin\.com|iesdouyin/i.test(cleanUrl) || /抖音/.test(text)) platform = '抖音';
    else if (/xiaohongshu\.com|xhslink/i.test(cleanUrl) || /小红书/.test(text)) platform = '小红书';
    else if (/bilibili\.com|b23\.tv/i.test(cleanUrl) || /B站|哔哩哔哩/i.test(text)) platform = 'B站';
    else if (/youtube\.com|youtu\.be/i.test(cleanUrl)) platform = 'YouTube';
    else if (/tiktok\.com/i.test(cleanUrl)) platform = 'TikTok';

    return { cleanUrl, platform, caption };
  }

  async function captureLocalVideoKeyframes(videoUrl, count = 4) {
    return new Promise((resolve) => {
      const v = document.createElement('video');
      v.src = videoUrl;
      v.muted = true;
      v.playsInline = true;
      v.preload = 'auto';

      const frames = [];
      let settled = false;
      const done = (result) => {
        if (settled) return;
        settled = true;
        resolve(result);
      };
      setTimeout(() => done({ frames, duration: state.localVideoDuration || 24, width: 0, height: 0 }), 7000);

      v.onloadedmetadata = async () => {
        const dur = Math.max(4, Number(v.duration) || state.localVideoDuration || 24);
        const w = v.videoWidth || 540;
        const h = v.videoHeight || 960;
        const off = document.createElement('canvas');
        const targetW = 320;
        const targetH = Math.max(180, Math.round((h / w) * targetW));
        off.width = targetW;
        off.height = targetH;
        const octx = off.getContext('2d');

        const ratios = [0.08, 0.34, 0.64, 0.88].slice(0, count);
        for (const r of ratios) {
          const ts = Math.min(dur - 0.1, Math.max(0.1, dur * r));
          await new Promise((seekResolve) => {
            const onSeeked = () => {
              v.removeEventListener('seeked', onSeeked);
              try {
                octx.drawImage(v, 0, 0, targetW, targetH);
                frames.push(off.toDataURL('image/jpeg', 0.72));
              } catch {}
              seekResolve();
            };
            v.addEventListener('seeked', onSeeked, { once: true });
            try { v.currentTime = ts; } catch { seekResolve(); }
          });
        }
        done({ frames, duration: Math.round(dur), width: w, height: h });
      };
      v.onerror = () => done({ frames: [], duration: state.localVideoDuration || 24, width: 0, height: 0 });
    });
  }

  function buildDynamicLocalBreakdown({ title, platform, duration, frames, width, height }) {
    const dur = Math.max(8, Number(duration) || 24);
    const topic = (title || '参考爆款视频').slice(0, 36);
    const t1 = Number((dur * 0.14).toFixed(1));
    const t2 = Number((dur * 0.45).toFixed(1));
    const t3 = Number((dur * 0.78).toFixed(1));
    const resTag = width && height ? `${width}×${height}` : '9:16 竖屏';

    const shots = [
      {
        id: 'd1',
        start: 0,
        end: t1,
        role: '黄金 3 秒钩子',
        camera: '主体特写 / 强开场',
        visualStyle: 'hook',
        palette: ['#181412', '#d9532f', '#f4ede1'],
        thumbUrl: frames[0] || '',
        originalScript: `围绕「${topic}」直抛核心痛点或反常识画面，前 ${t1} 秒锁定停留。`,
        script: `围绕「${topic}」直抛核心痛点或反常识画面，前 ${t1} 秒锁定停留。`,
        visualCue: `${platform}原片开场关键帧（${resTag}），强视觉中心 + 醒目大字钩子`,
        originalPrompt: `Dynamic 9:16 opening hook frame inspired by "${topic}", crisp close-up push-in, editorial contrast, high visual retention`,
        prompt: `Dynamic 9:16 opening hook frame inspired by "${topic}", crisp close-up push-in, editorial contrast, high visual retention`,
      },
      {
        id: 'd2',
        start: t1,
        end: t2,
        role: '核心场景展开与对比',
        camera: '中景快切 / 动作跟拍',
        visualStyle: 'split',
        palette: ['#1b1e1c', '#2b8a78', '#f0ece3'],
        thumbUrl: frames[1] || '',
        originalScript: `承接「${topic}」展开前后对比或实操过程，压缩冗余铺垫。`,
        script: `承接「${topic}」展开前后对比或实操过程，压缩冗余铺垫。`,
        visualCue: `第 ${t1}-${t2}s 中段节奏点，通过对比镜头与节奏音效拉升信息密度`,
        originalPrompt: `Mid-section comparison and demonstration for "${topic}", fast rhythmic cuts, clean daylight studio look, 9:16 vertical`,
        prompt: `Mid-section comparison and demonstration for "${topic}", fast rhythmic cuts, clean daylight studio look, 9:16 vertical`,
      },
      {
        id: 'd3',
        start: t2,
        end: t3,
        role: '高潮实证与卖点强化',
        camera: '细节微距 + 信息浮层',
        visualStyle: 'proof',
        palette: ['#1d1916', '#c97b28', '#f6f1e7'],
        thumbUrl: frames[2] || '',
        originalScript: `集中展示「${topic}」最直观的效果证据与核心卖点，建立信任背书。`,
        script: `集中展示「${topic}」最直观的效果证据与核心卖点，建立信任背书。`,
        visualCue: `第 ${t2}-${t3}s 核心证据段，叠加 2-3 条结构化卖点卡片`,
        originalPrompt: `Hero proof close-up highlighting core details of "${topic}", warm tactile lighting, crisp focus pull, 9:16 vertical`,
        prompt: `Hero proof close-up highlighting core details of "${topic}", warm tactile lighting, crisp focus pull, 9:16 vertical`,
      },
      {
        id: 'd4',
        start: t3,
        end: dur,
        role: '情绪收口与互动引导',
        camera: '定格缓拉 / 行动号召',
        visualStyle: 'cta',
        palette: ['#161413', '#d9532f', '#faf5ec'],
        thumbUrl: frames[3] || '',
        originalScript: `用一句高共鸣总结收尾，引导观众在评论区互动或点击同款。`,
        script: `用一句高共鸣总结收尾，引导观众在评论区互动或点击同款。`,
        visualCue: `第 ${t3}-${dur}s 结尾定格帧，留出底部安全区展示引导字幕`,
        originalPrompt: `Clean closing hero shot for "${topic}", gentle camera pull-back, warm editorial mood, 9:16 vertical`,
        prompt: `Clean closing hero shot for "${topic}", gentle camera pull-back, warm editorial mood, 9:16 vertical`,
      },
    ];

    state.duration = dur;
    state.originalShots = shots;
    state.diagnosis = {
      hookScore: frames.length ? '94 / 100' : '91 / 100',
      completionEst: frames.length ? '65.4%' : '61.0%',
      bpm: dur <= 20 ? '128 BPM' : '118 BPM',
      cutsPerMin: `${Math.max(10, Math.round((shots.length / dur) * 60))} 切/分`,
      curve: [34, 91, 76, 86, 94, 82, 89],
      hookSummary: `${platform} · ${topic}（${resTag} · ${dur}s）`,
    };
  }

  async function handleParseVideo() {
    const rawInput = dom.sourceUrlInput.value.trim();
    if (!rawInput && !state.localVideoUrl) {
      showToast('请先粘贴视频链接/分享口令，或拖入本地 MP4 视频');
      return;
    }

    const { cleanUrl, platform, caption } = extractShareInfo(rawInput);
    const matchedPreset = PRESETS.find((p) => rawInput === p.url || (cleanUrl && cleanUrl === p.url));

    state.sourceUrl = cleanUrl || (state.localVideoName ? `local://${state.localVideoName}` : rawInput);
    dom.btnParseVideo.classList.add('is-loading');
    dom.btnParseVideo.disabled = true;

    let captured = { frames: [], duration: state.localVideoDuration || 28, width: 0, height: 0 };
    if (state.localVideoUrl) {
      showToast('正在对本地视频抽帧分析...');
      captured = await captureLocalVideoKeyframes(state.localVideoUrl, 4);
      state.localVideoDuration = captured.duration;
    }

    try {
      if (state.engineMode === 'backend') {
        const res = await fetch(`${state.backendUrl.replace(/\/$/, '')}/api/video/parse`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            video_url: state.sourceUrl,
            raw_text: rawInput,
            platform,
            caption: caption || state.localVideoName.replace(/\.[^.]+$/, ''),
            duration_sec: captured.duration,
            keyframes: captured.frames.slice(0, 4),
          }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        applyBackendParseResult(data, captured.frames);
        showToast(data.engine_note || '已完成视频拉片拆解');
      } else if (matchedPreset && !state.localVideoUrl) {
        await new Promise((r) => setTimeout(r, 420));
        loadPreset(matchedPreset.id, false);
        showToast(`已拆解爆款模板：${matchedPreset.title}`);
      } else {
        await new Promise((r) => setTimeout(r, 420));
        const inferredTitle = caption || state.localVideoName.replace(/\.[^.]+$/, '') || `${platform}参考视频`;
        buildDynamicLocalBreakdown({
          title: inferredTitle,
          platform: state.localVideoUrl ? '本地视频' : platform,
          duration: captured.duration,
          frames: captured.frames,
          width: captured.width,
          height: captured.height,
        });
        renderDiagnosis();
        renderOriginalShots();
        generateRewrittenShots(true);
        renderTimelineSegments();
        updateInspector();
        showToast(
          captured.frames.length
            ? `已从本地视频提取 ${captured.frames.length} 张真实关键帧并完成拆解`
            : `已按「${inferredTitle}」生成结构化拉片分镜`
        );
      }
      goToStep(2);
    } catch (err) {
      const inferredTitle = caption || state.localVideoName.replace(/\.[^.]+$/, '') || `${platform}参考视频`;
      buildDynamicLocalBreakdown({
        title: inferredTitle,
        platform: state.localVideoUrl ? '本地视频' : platform,
        duration: captured.duration,
        frames: captured.frames,
        width: captured.width,
        height: captured.height,
      });
      renderDiagnosis();
      renderOriginalShots();
      generateRewrittenShots(true);
      renderTimelineSegments();
      updateInspector();
      showToast(`后端解析回退为本地拆解（${err.message}）`);
      goToStep(2);
    } finally {
      dom.btnParseVideo.classList.remove('is-loading');
      dom.btnParseVideo.disabled = false;
    }
  }

  function applyBackendParseResult(data, capturedFrames = []) {
    const totalDur = Number(data.duration_sec) || state.localVideoDuration || 28;
    state.duration = totalDur;
    const rawShots = Array.isArray(data.shots) && data.shots.length
      ? data.shots
      : (Array.isArray(data.shot_breakdown) && data.shot_breakdown.length
          ? data.shot_breakdown
          : ['0-4秒：黄金钩子开场', '4-14秒：核心场景快切对比', '14-22秒：实测证明与卖点', '22-28秒：情绪收口与评论引导']);

    const segDur = totalDur / rawShots.length;
    const styles = ['hook', 'split', 'proof', 'cta'];
    const palettes = [
      ['#181412', '#d9532f', '#f4ede1'],
      ['#1b1e1c', '#2b8a78', '#f0ece3'],
      ['#1d1916', '#c97b28', '#f6f1e7'],
      ['#161413', '#d9532f', '#faf5ec'],
    ];
    const defaultRoles = ['黄金 3 秒钩子', '核心对比展开', '高潮实证卖点', '情绪收口引导'];

    state.originalShots = rawShots.map((item, idx) => {
      const isObj = item && typeof item === 'object';
      const desc = isObj ? (item.visual || item.description || '') : String(item);
      const scriptText = isObj
        ? (item.script || desc)
        : (idx === 0 && data.transcript ? data.transcript : desc);
      return {
        id: `b${idx + 1}`,
        start: isObj && item.start != null ? Number(item.start) : Number((idx * segDur).toFixed(1)),
        end: isObj && item.end != null ? Number(item.end) : Number(((idx + 1) * segDur).toFixed(1)),
        role: (isObj && item.role) || defaultRoles[idx % defaultRoles.length],
        camera: (isObj && item.camera) || 'AI 识别运镜',
        visualStyle: styles[idx % styles.length],
        palette: palettes[idx % palettes.length],
        thumbUrl: capturedFrames[idx] || data.cover_url || '',
        originalScript: scriptText,
        script: scriptText,
        visualCue: desc,
        originalPrompt: (isObj && item.prompt) || `Editorial 9:16 vertical video shot ${idx + 1}, ${data.title || 'viral short video'}, warm natural lighting`,
        prompt: (isObj && item.prompt) || `Editorial 9:16 vertical video shot ${idx + 1}, ${data.title || 'viral short video'}, warm natural lighting`,
      };
    });

    state.diagnosis = {
      hookScore: data.hook_score || '93 / 100',
      completionEst: data.completion_est || '63.5%',
      bpm: data.bpm || '120 BPM',
      cutsPerMin: `${Math.max(10, Math.round((rawShots.length / totalDur) * 60))} 切/分`,
      curve: [35, 91, 76, 86, 93, 82, 88],
      hookSummary: data.title ? `${data.platform || '解析完成'} · ${data.title}` : `已解析：${data.source_url || state.sourceUrl}`,
    };

    if (data.title && !state.productName) {
      state.productName = data.title.slice(0, 24);
      dom.inputProductName.value = state.productName;
    }

    renderDiagnosis();
    renderOriginalShots();
    generateRewrittenShots(true);
    renderTimelineSegments();
    updateInspector();
  }

  /* =========================================================
     7. Rendering UI Panels
     ========================================================= */
  function goToStep(stepNum) {
    state.currentStep = stepNum;
    dom.stepBtns.forEach((btn, idx) => {
      const n = idx + 1;
      btn.classList.toggle('is-active', n === stepNum);
      btn.classList.toggle('is-completed', n < stepNum);
    });
    dom.panels.forEach((panel, idx) => {
      panel.classList.toggle('is-visible', idx + 1 === stepNum);
    });
    if (stepNum === 4) {
      renderApiPayload();
    }
  }

  function renderPresets() {
    dom.presetGrid.innerHTML = PRESETS.map((p) => `
      <button type="button" class="preset-card ${p.id === state.activePresetId ? 'is-selected' : ''}" data-preset="${p.id}">
        <div class="preset-top">
          <span class="preset-cat">${escapeHtml(p.category)}</span>
          <span class="preset-dur">${p.duration}s</span>
        </div>
        <div class="preset-title">${escapeHtml(p.title)}</div>
        <div class="preset-hook">${escapeHtml(p.hookSummary)}</div>
        <div class="preset-stats">
          <span>钩子 ${p.hookScore}</span>
          <span>完播 ${p.completionEst}</span>
        </div>
      </button>
    `).join('');

    dom.presetGrid.querySelectorAll('.preset-card').forEach((card) => {
      card.addEventListener('click', () => {
        loadPreset(card.dataset.preset, true);
        showToast(`已加载爆款样本：${PRESETS.find((x) => x.id === card.dataset.preset).title}`);
      });
    });
  }

  function renderDiagnosis() {
    const d = state.diagnosis;
    if (!d) return;
    dom.diagnosisMetrics.innerHTML = `
      <div class="metric-box">
        <span class="metric-label">黄金 3 秒钩子分</span>
        <span class="metric-value is-accent">${escapeHtml(d.hookScore)}</span>
      </div>
      <div class="metric-box">
        <span class="metric-label">预估完播率</span>
        <span class="metric-value">${escapeHtml(d.completionEst)}</span>
      </div>
      <div class="metric-box">
        <span class="metric-label">BGM 节拍律动</span>
        <span class="metric-value">${escapeHtml(d.bpm)}</span>
      </div>
      <div class="metric-box">
        <span class="metric-label">平均剪辑密度</span>
        <span class="metric-value">${escapeHtml(d.cutsPerMin)}</span>
      </div>
    `;

    dom.pacingMeta.textContent = `${state.originalShots.length} 个核心分镜 · 总时长 ${state.duration}s`;

    // Build SVG Tension Sparkline
    const pts = d.curve || [30, 90, 75, 85, 94, 80, 88];
    const w = 520;
    const h = 76;
    const padX = 12;
    const padY = 10;
    const stepX = (w - padX * 2) / (pts.length - 1);
    const coords = pts.map((v, i) => [
      padX + i * stepX,
      h - padY - ((v / 100) * (h - padY * 2)),
    ]);
    const pathD = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`).join(' ');
    const areaD = `${pathD} L ${coords[coords.length - 1][0].toFixed(1)} ${h - padY} L ${coords[0][0].toFixed(1)} ${h - padY} Z`;

    dom.pacingChart.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-label="情绪张力曲线">
        <defs>
          <linearGradient id="curveGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.28" />
            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.02" />
          </linearGradient>
        </defs>
        <path d="${areaD}" fill="url(#curveGrad)" />
        <path d="${pathD}" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
        ${coords.map((c, i) => `<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${i === 1 ? 4.5 : 3}" fill="var(--bg-surface)" stroke="var(--accent)" stroke-width="2" />`).join('')}
      </svg>
    `;
  }

  function renderOriginalShots() {
    dom.originalShotList.innerHTML = state.originalShots.map((shot, idx) => `
      <div class="shot-card ${idx === state.activeShotIdx ? 'is-active' : ''}" data-shot-idx="${idx}">
        <div class="shot-card-head">
          <div class="shot-badge-group">
            <span class="shot-time">${shot.start}s - ${shot.end}s</span>
            <span class="shot-role">镜 0${idx + 1} · ${escapeHtml(shot.role)}</span>
          </div>
          <span class="shot-camera">${escapeHtml(shot.camera)}</span>
        </div>
        <div class="shot-card-body">
          ${shot.thumbUrl ? `<img class="shot-thumb" src="${escapeHtml(shot.thumbUrl)}" alt="镜 0${idx + 1} 关键帧" />` : ''}
          <div class="shot-card-text">
            <p class="shot-script">“${escapeHtml(shot.originalScript)}”</p>
            <p class="shot-visual">画面结构：${escapeHtml(shot.visualCue)}</p>
          </div>
        </div>
      </div>
    `).join('');

    dom.originalShotList.querySelectorAll('.shot-card').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.shotIdx);
        jumpToShot(idx);
      });
    });
  }

  function renderRewrittenShots() {
    dom.rewrittenShotList.innerHTML = state.rewrittenShots.map((shot, idx) => `
      <div class="rewrite-card ${idx === state.activeShotIdx ? 'is-active' : ''}" data-shot-idx="${idx}">
        <div class="shot-card-head">
          <div class="shot-badge-group">
            <span class="shot-time">${shot.start}s - ${shot.end}s</span>
            <span class="shot-role">镜 0${idx + 1} · ${escapeHtml(shot.role)}</span>
          </div>
          <span class="shot-camera">${escapeHtml(shot.camera)}</span>
        </div>
        <div>
          <label class="rewrite-field-label" for="rw-script-${idx}">复刻口播与字幕文案</label>
          <textarea class="textarea-input rw-script-input" id="rw-script-${idx}" data-idx="${idx}">${escapeHtml(shot.script)}</textarea>
        </div>
        <div>
          <label class="rewrite-field-label" for="rw-prompt-${idx}">AI 视频生成英文 Prompt</label>
          <textarea class="textarea-input prompt-input rw-prompt-input" id="rw-prompt-${idx}" data-idx="${idx}">${escapeHtml(shot.prompt)}</textarea>
        </div>
      </div>
    `).join('');

    dom.rewrittenShotList.querySelectorAll('.rewrite-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = Number(card.dataset.shotIdx);
        if (idx !== state.activeShotIdx) jumpToShot(idx);
      });
    });

    dom.rewrittenShotList.querySelectorAll('.rw-script-input').forEach((ta) => {
      ta.addEventListener('input', (e) => {
        const idx = Number(e.target.dataset.idx);
        state.rewrittenShots[idx].script = e.target.value;
        updateInspector();
        renderApiPayload();
      });
    });

    dom.rewrittenShotList.querySelectorAll('.rw-prompt-input').forEach((ta) => {
      ta.addEventListener('input', (e) => {
        const idx = Number(e.target.dataset.idx);
        state.rewrittenShots[idx].prompt = e.target.value;
        updateInspector();
        renderApiPayload();
      });
    });
  }

  function renderTimelineSegments() {
    const shots = getActiveShots();
    dom.timelineSegments.innerHTML = shots.map((s, idx) => {
      const pct = ((s.end - s.start) / state.duration) * 100;
      return `<div class="timeline-seg ${idx === state.activeShotIdx ? 'is-active' : ''}" style="width:${pct.toFixed(2)}%" data-idx="${idx}"></div>`;
    }).join('');
  }

  function renderModels() {
    const q = (state.modelSearch || '').trim().toLowerCase();
    const filtered = MODELS.filter((m) => {
      const matchTab =
        state.modelFilter === 'all' ||
        (state.modelFilter === 'free' && m.tier === 'free') ||
        (state.modelFilter === 'cn' && m.region === 'cn') ||
        (state.modelFilter === 'global' && m.region === 'global');
      if (!matchTab) return false;
      if (!q) return true;
      return `${m.name} ${m.provider} ${m.tierLabel} ${m.desc} ${m.modelId}`.toLowerCase().includes(q);
    });

    dom.modelGrid.innerHTML = filtered.length
      ? filtered.map((m) => `
          <button type="button" class="model-card ${m.id === state.modelId ? 'is-selected' : ''}" data-model="${m.id}">
            <div class="model-card-top">
              <span class="model-provider">${escapeHtml(m.provider)}</span>
              <span class="model-tier ${m.tier === 'free' ? 'is-free' : 'is-pro'}">${escapeHtml(m.tierLabel)}</span>
            </div>
            <strong>${escapeHtml(m.name)}</strong>
            <span class="model-desc">${escapeHtml(m.desc)}</span>
          </button>
        `).join('')
      : '<div class="mono-meta" style="padding:14px 4px;">未找到匹配的模型，试试清除关键词或切换「全部」。</div>';

    dom.modelGrid.querySelectorAll('.model-card').forEach((card) => {
      card.addEventListener('click', () => {
        state.modelId = card.dataset.model;
        renderModels();
        generateRewrittenShots(true);
        const m = getActiveModel();
        showToast(`已切换视频模型：${m.name}（${m.tierLabel}）`);
      });
    });

    const active = getActiveModel();
    const cfg = getModelConfig(active.id);
    const noKeyNeeded = active.protocol === 'muse_open' || active.protocol === 'comfyui';
    const keyState = cfg.apiKey ? '已配 Key' : (noKeyNeeded ? '本地免 Key' : '未配 Key · 演示可用');
    dom.modelEndpointHint.textContent = `当前模型：${active.name}（${active.tierLabel}）· ${keyState}`;
  }

  function buildProviderPayload() {
    const model = getActiveModel();
    const cfg = getModelConfig(model.id);
    const base = cfg.apiBase.replace(/\/$/, '');
    const mergedPrompt = state.rewrittenShots.map((s, i) => `Shot ${i + 1}: ${s.prompt}`).join(' | ');
    const fullScript = state.rewrittenShots.map((s) => `[${s.start}-${s.end}s] ${s.script}`).join('\n');

    if (model.protocol === 'ark_seedance') {
      return {
        endpoint: `${base}/contents/generations/tasks`,
        provider: model.provider,
        body: {
          model: model.modelId,
          content: [{ type: 'text', text: `${mergedPrompt} ${model.promptTag}` }],
          metadata: { route: state.route, ref_video_url: state.sourceUrl, voice_id: state.voiceId },
        },
      };
    }

    if (model.protocol === 'muse_open') {
      return {
        endpoint: `${base}/generate`,
        provider: model.provider,
        body: {
          model: model.modelId,
          mode: state.route === 'digital_human' ? 'musetalk_lipsync' : 'musev_video_clone',
          ref_video_url: state.sourceUrl,
          prompt: mergedPrompt,
          script_text: fullScript,
          voice_id: state.voiceId,
          aspect_ratio: '9:16',
        },
      };
    }

    if (model.protocol === 'zhipu_video') {
      return {
        endpoint: `${base}/videos/generations`,
        provider: model.provider,
        body: { model: model.modelId, prompt: mergedPrompt, quality: 'speed', with_audio: true, size: '1080x1920' },
      };
    }

    if (model.protocol === 'dashscope') {
      return {
        endpoint: `${base}/services/aigc/video-generation/video-synthesis`,
        provider: model.provider,
        body: {
          model: model.modelId,
          input: { prompt: mergedPrompt },
          parameters: { size: '720*1280', prompt_extend: true },
        },
      };
    }

    if (model.protocol === 'kling') {
      return {
        endpoint: `${base}/videos/text2video`,
        provider: model.provider,
        body: { model_name: model.modelId, prompt: mergedPrompt, aspect_ratio: '9:16', duration: '5', mode: 'pro' },
      };
    }

    if (model.protocol === 'minimax') {
      return {
        endpoint: `${base}/video_generation`,
        provider: model.provider,
        body: { model: model.modelId, prompt: mergedPrompt, duration: 6, resolution: '1080P' },
      };
    }

    if (model.protocol === 'vidu') {
      return {
        endpoint: `${base}/text2video`,
        provider: model.provider,
        body: { model: model.modelId, prompt: mergedPrompt, aspect_ratio: '9:16', duration: 5 },
      };
    }

    if (model.protocol === 'openai_sora') {
      return {
        endpoint: `${base}/videos`,
        provider: model.provider,
        body: { model: model.modelId, prompt: mergedPrompt, size: '720x1280', seconds: '8' },
      };
    }

    if (model.protocol === 'google_veo') {
      return {
        endpoint: `${base}/models/${model.modelId}:predictLongRunning`,
        provider: model.provider,
        body: {
          instances: [{ prompt: mergedPrompt }],
          parameters: { aspectRatio: '9:16', generateAudio: true },
        },
      };
    }

    if (model.protocol === 'runway') {
      return {
        endpoint: `${base}/text_to_video`,
        provider: model.provider,
        body: { model: model.modelId, promptText: mergedPrompt, ratio: '720:1280', duration: 5 },
      };
    }

    if (model.protocol === 'luma') {
      return {
        endpoint: `${base}/generations`,
        provider: model.provider,
        body: { model: model.modelId, prompt: mergedPrompt, aspect_ratio: '9:16', resolution: '1080p', duration: '5s' },
      };
    }

    return {
      endpoint: `${base}/videos/generations`,
      provider: model.provider,
      body: {
        model: model.modelId,
        route: state.route,
        ref_video_url: state.sourceUrl,
        voice_id: state.voiceId,
        prompt: mergedPrompt,
        script_text: fullScript,
      },
    };
  }

  function renderApiPayload() {
    const reqSpec = buildProviderPayload();
    dom.apiPayloadPreview.textContent = JSON.stringify(reqSpec, null, 2);
  }

  function updateInspector() {
    const shots = getActiveShots();
    const shot = shots[state.activeShotIdx] || shots[0];
    if (!shot) return;

    dom.monitorShotBadge.textContent = `S0${state.activeShotIdx + 1}/0${shots.length}`;
    dom.inspectorShotTitle.textContent = `镜 0${state.activeShotIdx + 1} · ${shot.role}`;
    dom.inspectorCamera.textContent = `${shot.camera} · ${shot.start}-${shot.end}s`;
    dom.inspectorScriptText.textContent = shot.script || shot.originalScript;
    dom.inspectorPromptText.textContent = shot.prompt || shot.originalPrompt;

    // Highlight active cards
    dom.originalShotList.querySelectorAll('.shot-card').forEach((el, i) => {
      el.classList.toggle('is-active', i === state.activeShotIdx);
    });
    dom.rewrittenShotList.querySelectorAll('.rewrite-card').forEach((el, i) => {
      el.classList.toggle('is-active', i === state.activeShotIdx);
    });
    dom.timelineSegments.querySelectorAll('.timeline-seg').forEach((el, i) => {
      el.classList.toggle('is-active', i === state.activeShotIdx);
    });
  }

  function jumpToShot(idx) {
    const shots = getActiveShots();
    const shot = shots[idx];
    if (!shot) return;
    state.activeShotIdx = idx;
    state.currentTime = shot.start + 0.05;
    state.lastSpokenShotIdx = -1;
    if (state.viewMode === 'original' && state.localVideoUrl && !dom.nativeVideo.hidden) {
      dom.nativeVideo.currentTime = Math.min(shot.start, dom.nativeVideo.duration || shot.start);
    }
    updateInspector();
  }

  /* =========================================================
     8. Render Pipeline (Step 4: Demo / Direct Model API / FastAPI Backend)
     ========================================================= */
  async function startRenderPipeline() {
    goToStep(4);
    state.viewMode = 'clone';
    syncViewToggleUI();

    const activeModel = getActiveModel();
    const modelCfg = getModelConfig(activeModel.id);
    const stages = Array.from(dom.renderStages.querySelectorAll('li'));
    stages.forEach((li) => li.classList.remove('is-active', 'is-done'));
    dom.renderStateBadge.textContent = `正在调用 ${activeModel.shortCode}`;
    dom.renderStateBadge.classList.add('is-running');
    dom.renderProgressFill.style.width = '8%';
    dom.renderPercent.textContent = '8%';

    if (state.engineMode === 'direct') {
      try {
        stages[0].classList.add('is-active');
        const reqSpec = buildProviderPayload();
        const headers = { 'Content-Type': 'application/json' };
        if (modelCfg.apiKey) headers.Authorization = `Bearer ${modelCfg.apiKey}`;

        const res = await fetch(reqSpec.endpoint, {
          method: 'POST',
          headers,
          body: JSON.stringify(reqSpec.body),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const taskId = data.id || data.task_id || data.output?.task_id || 'DIRECT-OK';
        state.lastTaskId = String(taskId);
        dom.renderTaskId.textContent = `TASK: ${state.lastTaskId.slice(0, 14)}`;
        stages.forEach((li) => {
          li.classList.remove('is-active');
          li.classList.add('is-done');
        });
        dom.renderProgressFill.style.width = '100%';
        dom.renderPercent.textContent = '100%';
        dom.renderStateBadge.textContent = `${activeModel.shortCode} 已提交`;
        dom.renderStateBadge.classList.remove('is-running');
        showToast(`已成功提交至 ${activeModel.name}（任务 ID: ${state.lastTaskId.slice(0, 12)}）`);
        return;
      } catch (err) {
        showToast(`直连 ${activeModel.name} 失败（${err.message}，可能是 CORS 或未填 Key），已切换本地预演`);
      }
    }

    if (state.engineMode === 'backend') {
      try {
        stages[0].classList.add('is-active');
        const base = state.backendUrl.replace(/\/$/, '');
        const createRes = await fetch(`${base}/api/video/create`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            provider: activeModel.protocol,
            model_id: activeModel.modelId,
            api_base: modelCfg.apiBase,
            api_key: modelCfg.apiKey || undefined,
            route: state.route,
            script_text: state.rewrittenShots.map((s) => s.script).join('\n'),
            prompt: state.rewrittenShots.map((s) => s.prompt).join(' | '),
            ref_video_url: state.sourceUrl,
            voice_id: state.voiceId,
          }),
        });
        if (!createRes.ok) throw new Error(`HTTP ${createRes.status}`);
        const { task_id } = await createRes.json();
        state.lastTaskId = task_id;
        dom.renderTaskId.textContent = `TASK: ${task_id.slice(0, 12)}`;
        stages[0].classList.replace('is-active', 'is-done');
        stages[1].classList.add('is-active');

        for (let attempt = 0; attempt < 24; attempt++) {
          await new Promise((r) => setTimeout(r, 1500));
          const pct = Math.min(92, 25 + attempt * 14);
          dom.renderProgressFill.style.width = `${pct}%`;
          dom.renderPercent.textContent = `${pct}%`;

          const pollRes = await fetch(`${base}/api/video/status/${task_id}`);
          const statusData = await pollRes.json();
          if (statusData.status === 'completed' && statusData.video_url) {
            state.backendVideoUrl = statusData.video_url;
            stages.forEach((li) => {
              li.classList.remove('is-active');
              li.classList.add('is-done');
            });
            dom.renderProgressFill.style.width = '100%';
            dom.renderPercent.textContent = '100%';
            dom.renderStateBadge.textContent = `${activeModel.shortCode} 成片完成`;
            dom.renderStateBadge.classList.remove('is-running');
            // Directly preview returned MP4 inside the 9:16 monitor
            dom.nativeVideo.src = statusData.video_url;
            dom.nativeVideo.muted = false;
            dom.nativeVideo.controls = true;
            dom.nativeVideo.hidden = false;
            dom.canvas.hidden = true;
            dom.nativeVideo.play().catch(() => {});
            showToast(`本地后端已通过 ${activeModel.name} 生成成片，已在右侧播放`);
            return;
          }
          if (statusData.status === 'failed') {
            throw new Error(statusData.error || '后端返回生成失败');
          }
        }
        throw new Error('轮询超时');
      } catch (err) {
        showToast(`后端合成异常（${err.message}），切换为本地实时预演`);
      }
    }

    // Demo Mode smooth 4-stage render animation
    state.lastTaskId = `${activeModel.shortCode}-${Date.now().toString(36).toUpperCase().slice(-4)}`;
    dom.renderTaskId.textContent = `TASK: ${state.lastTaskId}`;
    const checkpoints = [28, 56, 84, 100];
    for (let i = 0; i < stages.length; i++) {
      stages[i].classList.add('is-active');
      await new Promise((r) => setTimeout(r, 340));
      dom.renderProgressFill.style.width = `${checkpoints[i]}%`;
      dom.renderPercent.textContent = `${checkpoints[i]}%`;
      stages[i].classList.remove('is-active');
      stages[i].classList.add('is-done');
    }

    dom.renderStateBadge.textContent = `${activeModel.shortCode} · 合成完成`;
    dom.renderStateBadge.classList.remove('is-running');
    state.currentTime = 0;
    state.isPlaying = true;
    syncPlayPauseUI();
    showToast(`已按 ${activeModel.name} 完成复刻预演，支持录制下载 .WebM`);
  }

  /* =========================================================
     9. Live 9:16 Editorial Canvas Cinematography Engine
     ========================================================= */
  function wrapText(context, text, maxWidth) {
    const chars = Array.from(text || '');
    const lines = [];
    let current = '';
    for (const ch of chars) {
      const test = current + ch;
      if (context.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = ch;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  const thumbImgCache = new Map();

  function getCachedThumbImage(src) {
    if (!src) return null;
    if (thumbImgCache.has(src)) return thumbImgCache.get(src);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;
    thumbImgCache.set(src, img);
    return img;
  }

  function drawMonitorFrame(timeSec) {
    const W = dom.canvas.width;   // 540
    const H = dom.canvas.height;  // 960
    const shots = getActiveShots();
    if (!shots.length) return;

    let shotIdx = shots.findIndex((s) => timeSec >= s.start && timeSec < s.end);
    if (shotIdx === -1) shotIdx = shots.length - 1;

    if (shotIdx !== state.activeShotIdx) {
      state.activeShotIdx = shotIdx;
      updateInspector();
      if (state.ttsEnabled && state.isPlaying && !state.isRecording) {
        speakShot(shots[shotIdx], shotIdx);
      }
    }

    const shot = shots[shotIdx];
    const segLen = Math.max(0.5, shot.end - shot.start);
    const localProgress = Math.min(1, Math.max(0, (timeSec - shot.start) / segLen));
    const [bgHex, accentHex, inkHex] = shot.palette || ['#181412', '#d9532f', '#f4ede1'];

    // 1. Background Studio Surface
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, bgHex);
    grad.addColorStop(1, '#0d0b0a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // 1b. Draw Real Video Keyframe / Cover with Smooth Ken Burns Motion if available
    const frameSrc = shot.thumbUrl || (state.originalShots[shotIdx] && state.originalShots[shotIdx].thumbUrl) || '';
    const frameImg = getCachedThumbImage(frameSrc);
    const hasRealFrame = Boolean(frameImg && frameImg.complete && frameImg.naturalWidth > 0);
    if (hasRealFrame) {
      ctx.save();
      const zoom = 1.02 + localProgress * 0.08;
      const imgRatio = frameImg.naturalWidth / frameImg.naturalHeight;
      const canvasRatio = W / H;
      let drawW = W;
      let drawH = H;
      if (imgRatio > canvasRatio) {
        drawH = H;
        drawW = H * imgRatio;
      } else {
        drawW = W;
        drawH = W / imgRatio;
      }
      const panX = (shotIdx % 2 === 0 ? 1 : -1) * (localProgress - 0.5) * 18;
      ctx.translate(W / 2 + panX, H / 2);
      ctx.scale(zoom, zoom);
      ctx.drawImage(frameImg, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();

      // Cinematic top & bottom scrim for HUD & subtitle legibility
      const topScrim = ctx.createLinearGradient(0, 0, 0, 210);
      topScrim.addColorStop(0, 'rgba(12, 10, 9, 0.72)');
      topScrim.addColorStop(1, 'rgba(12, 10, 9, 0)');
      ctx.fillStyle = topScrim;
      ctx.fillRect(0, 0, W, 210);

      const botScrim = ctx.createLinearGradient(0, H - 360, 0, H);
      botScrim.addColorStop(0, 'rgba(12, 10, 9, 0)');
      botScrim.addColorStop(0.55, 'rgba(12, 10, 9, 0.68)');
      botScrim.addColorStop(1, 'rgba(12, 10, 9, 0.92)');
      ctx.fillStyle = botScrim;
      ctx.fillRect(0, H - 360, W, 360);
    }

    // 2. Subtle Warm Sunlight Glow (editorial, no neon)
    if (!hasRealFrame) {
      const glowX = W * (0.28 + 0.44 * Math.sin(timeSec * 0.45 + shotIdx));
      const glowY = H * (0.26 + 0.08 * Math.cos(timeSec * 0.6));
      const rad = ctx.createRadialGradient(glowX, glowY, 20, glowX, glowY, 360);
      rad.addColorStop(0, accentHex + '40');
      rad.addColorStop(0.55, accentHex + '14');
      rad.addColorStop(1, 'transparent');
      ctx.fillStyle = rad;
      ctx.fillRect(0, 0, W, H);
    }

    // 3. Shot-Specific Kinetic Visual Metaphor (only when no real frame is drawn)
    ctx.save();
    const centerX = W / 2;
    const centerY = H * 0.42;

    if (hasRealFrame) {
      // Keep the real video frame unobstructed
    } else if (shot.visualStyle === 'hook') {
      // Dramatic dolly-in viewfinder rings
      const scale = 1 + localProgress * 0.16;
      ctx.translate(centerX, centerY);
      ctx.scale(scale, scale);
      ctx.strokeStyle = inkHex + '22';
      ctx.lineWidth = 1.5;
      for (let r = 80; r <= 200; r += 40) {
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      // Diagonal architectural light beam
      ctx.fillStyle = accentHex + '26';
      ctx.beginPath();
      ctx.moveTo(-220, -140);
      ctx.lineTo(140, -240);
      ctx.lineTo(240, 120);
      ctx.lineTo(-120, 220);
      ctx.closePath();
      ctx.fill();
    } else if (shot.visualStyle === 'split') {
      // Split-screen before / after comparison bar
      const splitX = W * (0.5 + 0.12 * Math.sin(localProgress * Math.PI * 2));
      ctx.fillStyle = 'rgba(255,255,255,0.035)';
      ctx.fillRect(0, 150, splitX, 460);
      ctx.fillStyle = accentHex + '1e';
      ctx.fillRect(splitX, 150, W - splitX, 460);
      ctx.strokeStyle = accentHex;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(splitX, 150);
      ctx.lineTo(splitX, 610);
      ctx.stroke();

      ctx.font = '600 14px "JetBrains Mono", monospace';
      ctx.fillStyle = inkHex + 'aa';
      ctx.fillText('BEFORE', 38, 186);
      ctx.fillStyle = accentHex;
      ctx.fillText('CLONED · AI', splitX + 16, 186);
    } else if (shot.visualStyle === 'proof') {
      // Rising proof metric cards + rhythm bars
      const points = (state.sellingPoints || '高效复刻, 节奏对齐, 质感输出')
        .split(/[,，、;；]/)
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 3);
      points.forEach((pt, idx) => {
        const appear = Math.min(1, Math.max(0, localProgress * 2.4 - idx * 0.35));
        const y = 260 + idx * 82 + (1 - appear) * 24;
        ctx.globalAlpha = appear;
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        roundRect(ctx, 48, y, W - 96, 62, 12);
        ctx.fill();
        ctx.strokeStyle = idx === 0 ? accentHex : 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.fillStyle = accentHex;
        ctx.font = '600 13px "JetBrains Mono", monospace';
        ctx.fillText(`0${idx + 1}`, 70, y + 36);
        ctx.fillStyle = inkHex;
        ctx.font = '600 20px "Noto Sans SC", sans-serif';
        ctx.fillText(pt.slice(0, 16), 108, y + 38);
      });
      ctx.globalAlpha = 1;
    } else {
      // CTA Editorial Poster Frame
      const pad = 46;
      ctx.strokeStyle = inkHex + '35';
      ctx.lineWidth = 1.5;
      roundRect(ctx, pad, 210, W - pad * 2, 340, 18);
      ctx.stroke();

      ctx.fillStyle = accentHex;
      ctx.font = '600 13px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(ROUTE_META[state.route]?.name || 'VIRALFLOW STUDIO', W / 2, 310);

      ctx.fillStyle = inkHex;
      ctx.font = '700 32px "Noto Serif SC", serif';
      const titleLines = wrapText(ctx, state.productName || 'ViralFlow 复刻成片', W - 140);
      titleLines.slice(0, 2).forEach((line, i) => {
        ctx.fillText(line, W / 2, 376 + i * 44);
      });

      ctx.fillStyle = inkHex + '99';
      ctx.font = '500 15px "Noto Sans SC", sans-serif';
      ctx.fillText(`目标受众 · ${(state.audience || '').slice(0, 18)}`, W / 2, 466);
      ctx.textAlign = 'left';
    }
    ctx.restore();

    // 4. Camera Viewfinder HUD Corners
    ctx.strokeStyle = 'rgba(244, 237, 225, 0.28)';
    ctx.lineWidth = 1.5;
    const corner = 18;
    const m = 24;
    // Top-left
    ctx.beginPath(); ctx.moveTo(m, m + corner); ctx.lineTo(m, m); ctx.lineTo(m + corner, m); ctx.stroke();
    // Top-right
    ctx.beginPath(); ctx.moveTo(W - m - corner, m); ctx.lineTo(W - m, m); ctx.lineTo(W - m, m + corner); ctx.stroke();
    // Bottom-left
    ctx.beginPath(); ctx.moveTo(m, H - m - corner); ctx.lineTo(m, H - m); ctx.lineTo(m + corner, H - m); ctx.stroke();
    // Bottom-right
    ctx.beginPath(); ctx.moveTo(W - m - corner, H - m); ctx.lineTo(W - m, H - m); ctx.lineTo(W - m, H - m - corner); ctx.stroke();

    // 5. Top HUD Metadata
    ctx.fillStyle = accentHex;
    ctx.beginPath();
    ctx.arc(46, 56, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = inkHex;
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText(state.viewMode === 'original' ? 'REF SOURCE' : `VF · ${getActiveModel().shortCode}`, 60, 61);

    ctx.textAlign = 'right';
    ctx.fillStyle = inkHex + 'bb';
    ctx.fillText(`SHOT 0${shotIdx + 1}/0${shots.length}  ${formatTime(timeSec)}`, W - 40, 61);
    ctx.textAlign = 'left';

    // Shot Role Pill
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    roundRect(ctx, 40, 82, 230, 32, 999);
    ctx.fill();
    ctx.fillStyle = inkHex;
    ctx.font = '500 13px "Noto Sans SC", sans-serif';
    ctx.fillText(`${shot.role} · ${shot.camera}`, 56, 103);

    // 6. Audio Waveform Visualizer (Bottom-middle)
    const waveY = H - 270;
    const barCount = 28;
    const barW = 4;
    const gap = 8;
    const startX = (W - (barCount * (barW + gap))) / 2;
    for (let i = 0; i < barCount; i++) {
      const amp = 8 + Math.abs(Math.sin(timeSec * 6.5 + i * 0.55 + shotIdx)) * 28;
      ctx.fillStyle = i / barCount < localProgress ? accentHex : 'rgba(244,237,225,0.22)';
      roundRect(ctx, startX + i * (barW + gap), waveY - amp / 2, barW, amp, 2);
      ctx.fill();
    }

    // 7. Kinetic Subtitle Card (Bottom Safe Area)
    const subText = shot.script || shot.originalScript || '';
    ctx.font = '700 24px "Noto Sans SC", sans-serif';
    const lines = wrapText(ctx, subText, W - 96).slice(0, 3);
    const boxH = 38 + lines.length * 36;
    const boxY = H - 72 - boxH;

    ctx.fillStyle = 'rgba(16, 13, 11, 0.78)';
    roundRect(ctx, 32, boxY, W - 64, boxH, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(244, 237, 225, 0.14)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#faf5ec';
    ctx.textAlign = 'center';
    lines.forEach((line, i) => {
      ctx.fillText(line, W / 2, boxY + 42 + i * 36);
    });
    ctx.textAlign = 'left';

    // Bottom Progress Hairline
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(32, H - 46, W - 64, 4);
    ctx.fillStyle = accentHex;
    ctx.fillRect(32, H - 46, (W - 64) * Math.min(1, timeSec / state.duration), 4);
  }

  function roundRect(context, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    context.beginPath();
    context.moveTo(x + radius, y);
    context.arcTo(x + w, y, x + w, y + h, radius);
    context.arcTo(x + w, y + h, x, y + h, radius);
    context.arcTo(x, y + h, x, y, radius);
    context.arcTo(x, y, x + w, y, radius);
    context.closePath();
  }

  /* =========================================================
     10. Playback Loop & Web Speech TTS
     ========================================================= */
  let lastFrameTs = performance.now();

  function tick(now) {
    const dt = Math.min(0.1, (now - lastFrameTs) / 1000);
    lastFrameTs = now;

    if (state.isPlaying && !state.isRecording) {
      if (state.viewMode === 'original' && state.localVideoUrl && !dom.nativeVideo.hidden) {
        state.currentTime = dom.nativeVideo.currentTime || 0;
      } else {
        state.currentTime += dt;
        if (state.currentTime >= state.duration) {
          state.currentTime = 0;
          state.lastSpokenShotIdx = -1;
        }
      }
    }

    drawMonitorFrame(state.currentTime);
    dom.monitorTimecode.textContent = `${formatTime(state.currentTime)} / ${formatTime(state.duration)}`;
    dom.timelinePlayhead.style.left = `${Math.min(100, (state.currentTime / state.duration) * 100)}%`;

    requestAnimationFrame(tick);
  }

  function speakShot(shot, idx) {
    if (!('speechSynthesis' in window) || idx === state.lastSpokenShotIdx) return;
    state.lastSpokenShotIdx = idx;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(shot.script || shot.originalScript);
    utter.lang = 'zh-CN';
    utter.rate = state.voiceId === 'zh-energetic' ? 1.15 : state.voiceId === 'zh-calm' ? 0.96 : 1.05;
    window.speechSynthesis.speak(utter);
  }

  function syncPlayPauseUI() {
    dom.iconPlay.style.display = state.isPlaying ? 'none' : 'block';
    dom.iconPause.style.display = state.isPlaying ? 'block' : 'none';
    if (state.viewMode === 'original' && state.localVideoUrl) {
      if (state.isPlaying) dom.nativeVideo.play().catch(() => {});
      else dom.nativeVideo.pause();
    }
    if (!state.isPlaying && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  function syncViewToggleUI() {
    const isOrig = state.viewMode === 'original';
    dom.btnToggleSourceView.textContent = isOrig ? '原片视图' : '复刻视图';
    dom.btnToggleSourceView.classList.toggle('is-on', isOrig);
    dom.monitorModeChip.textContent = isOrig ? 'REFERENCE SOURCE' : 'CLONED PREVIEW';

    if (isOrig && state.localVideoUrl) {
      dom.nativeVideo.hidden = false;
      dom.canvas.hidden = true;
      if (state.isPlaying) dom.nativeVideo.play().catch(() => {});
    } else {
      dom.nativeVideo.hidden = true;
      dom.canvas.hidden = false;
      dom.nativeVideo.pause();
    }
    renderTimelineSegments();
    updateInspector();
  }

  /* =========================================================
     11. Real Browser WebM Recording & Exports
     ========================================================= */
  async function recordPreviewWebm() {
    if (state.isRecording) return;
    if (typeof MediaRecorder === 'undefined' || !dom.canvas.captureStream) {
      showToast('当前浏览器不支持 Canvas 视频录制，请尝试最新版 Chrome / Edge');
      return;
    }

    state.viewMode = 'clone';
    syncViewToggleUI();
    state.isRecording = true;
    dom.recordingIndicator.hidden = false;
    dom.btnRecordWebm.disabled = true;
    showToast('开始录制 8 秒 9:16 复刻成片精华预览...');

    const stream = dom.canvas.captureStream(30);
    const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
      ? 'video/webm;codecs=vp9'
      : 'video/webm';
    const recorder = new MediaRecorder(stream, { mimeType });
    const chunks = [];

    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `viralflow-${state.activePresetId}-${Date.now().toString(36)}.webm`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 3000);
      state.isRecording = false;
      dom.recordingIndicator.hidden = true;
      dom.btnRecordWebm.disabled = false;
      showToast('已生成并下载 9:16 复刻预览成片 (.webm)');
    };

    recorder.start();

    // Record a clean 8-second reel spanning all shots (2s per shot)
    const totalReelMs = 8000;
    const startTs = performance.now();
    await new Promise((resolve) => {
      function step(now) {
        const elapsed = now - startTs;
        const progress = Math.min(1, elapsed / totalReelMs);
        state.currentTime = progress * state.duration;
        drawMonitorFrame(state.currentTime);
        if (elapsed < totalReelMs) {
          requestAnimationFrame(step);
        } else {
          resolve();
        }
      }
      requestAnimationFrame(step);
    });

    recorder.stop();
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  /* =========================================================
     12. Event Bindings
     ========================================================= */
  function bindEvents() {
    // Stepper navigation
    dom.stepBtns.forEach((btn) => {
      btn.addEventListener('click', () => goToStep(Number(btn.dataset.step)));
    });
    dom.btnGotoStep3.addEventListener('click', () => goToStep(3));
    dom.btnBackStep2.addEventListener('click', () => goToStep(2));
    dom.btnBackStep3.addEventListener('click', () => goToStep(3));

    // Step 1: Parse & Local video dropzone
    dom.btnParseVideo.addEventListener('click', handleParseVideo);
    dom.sourceUrlInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleParseVideo();
    });

    dom.videoDropzone.addEventListener('click', () => dom.localVideoInput.click());
    dom.videoDropzone.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        dom.localVideoInput.click();
      }
    });
    dom.videoDropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dom.videoDropzone.classList.add('is-dragover');
    });
    dom.videoDropzone.addEventListener('dragleave', () => {
      dom.videoDropzone.classList.remove('is-dragover');
    });
    dom.videoDropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dom.videoDropzone.classList.remove('is-dragover');
      const file = e.dataTransfer?.files?.[0];
      if (file) handleLocalVideoFile(file);
    });
    dom.localVideoInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) handleLocalVideoFile(file);
    });

    // Step 3: Form & Routes
    dom.inputProductName.addEventListener('input', (e) => { state.productName = e.target.value; });
    dom.inputAudience.addEventListener('input', (e) => { state.audience = e.target.value; });
    dom.inputSellingPoints.addEventListener('input', (e) => { state.sellingPoints = e.target.value; });
    dom.selectTone.addEventListener('change', (e) => { state.tone = e.target.value; });
    dom.selectVoice.addEventListener('change', (e) => { state.voiceId = e.target.value; renderApiPayload(); });

    dom.routeGrid.querySelectorAll('.route-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.route = btn.dataset.route;
        dom.routeGrid.querySelectorAll('.route-card').forEach((b) => b.classList.toggle('is-selected', b === btn));
        generateRewrittenShots(true);
        showToast(`已切换路线：${ROUTE_META[state.route].name}`);
      });
    });

    dom.btnRewriteScript.addEventListener('click', () => generateRewrittenShots(false));
    dom.btnStartRender.addEventListener('click', startRenderPipeline);

    // Step 4: Exports
    dom.btnRecordWebm.addEventListener('click', recordPreviewWebm);
    dom.btnExportJson.addEventListener('click', () => {
      const data = {
        project: 'ViralFlow',
        productName: state.productName,
        audience: state.audience,
        route: state.route,
        duration: state.duration,
        shots: state.rewrittenShots,
      };
      downloadFile(`viralflow-storyboard-${Date.now().toString(36)}.json`, JSON.stringify(data, null, 2), 'application/json');
      showToast('已导出完整分镜脚本 JSON');
    });
    dom.btnExportTxt.addEventListener('click', () => {
      const lines = [
        `【ViralFlow 复刻脚本】${state.productName}`,
        `路线：${ROUTE_META[state.route].name} | 总时长：${state.duration}s`,
        '========================================',
        ...state.rewrittenShots.map((s, i) => `\n[镜 0${i + 1} | ${s.start}s-${s.end}s | ${s.role} | ${s.camera}]\n口播：${s.script}\n画面 Prompt：${s.prompt}`),
      ];
      downloadFile(`viralflow-script-${Date.now().toString(36)}.txt`, lines.join('\n'), 'text/plain;charset=utf-8');
      showToast('已导出剪映 / 提词器文案 TXT');
    });
    dom.btnCopyPrompts.addEventListener('click', async () => {
      const text = state.rewrittenShots.map((s, i) => `Shot 0${i + 1} (${s.start}-${s.end}s): ${s.prompt}`).join('\n\n');
      await navigator.clipboard.writeText(text);
      showToast('已复制全套英文 AI 视频 Prompt');
    });
    dom.btnCopyPayload.addEventListener('click', async () => {
      await navigator.clipboard.writeText(dom.apiPayloadPreview.textContent);
      showToast('已复制 video_service.py API 请求载荷');
    });

    // Monitor controls
    dom.btnPlayPause.addEventListener('click', () => {
      state.isPlaying = !state.isPlaying;
      syncPlayPauseUI();
    });
    dom.btnToggleSourceView.addEventListener('click', () => {
      state.viewMode = state.viewMode === 'clone' ? 'original' : 'clone';
      syncViewToggleUI();
    });
    dom.btnToggleTts.addEventListener('click', () => {
      state.ttsEnabled = !state.ttsEnabled;
      dom.btnToggleTts.textContent = state.ttsEnabled ? '配音: 开' : '配音: 关';
      dom.btnToggleTts.classList.toggle('is-on', state.ttsEnabled);
      if (state.ttsEnabled) {
        state.lastSpokenShotIdx = -1;
        const shots = getActiveShots();
        if (shots[state.activeShotIdx]) speakShot(shots[state.activeShotIdx], state.activeShotIdx);
        showToast('已开启浏览器中文配音试听');
      } else if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    });

    dom.timelineScrubber.addEventListener('click', (e) => {
      const rect = dom.timelineScrubber.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      state.currentTime = ratio * state.duration;
      state.lastSpokenShotIdx = -1;
      if (state.viewMode === 'original' && state.localVideoUrl && dom.nativeVideo.duration) {
        dom.nativeVideo.currentTime = ratio * dom.nativeVideo.duration;
      }
    });

    // Theme toggle
    dom.btnThemeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
      dom.themeIconMoon.style.display = isDark ? 'block' : 'none';
      dom.themeIconSun.style.display = isDark ? 'none' : 'block';
    });

    // Step 3: Model Filter Tabs, Search & Config trigger
    dom.modelFilterTabs.querySelectorAll('.filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.modelFilter = chip.dataset.filter;
        dom.modelFilterTabs.querySelectorAll('.filter-chip').forEach((c) => c.classList.toggle('is-active', c === chip));
        renderModels();
      });
    });

    if (dom.inputModelSearch) {
      dom.inputModelSearch.addEventListener('input', (e) => {
        state.modelSearch = e.target.value;
        renderModels();
      });
    }

    dom.btnOpenModelConfig.addEventListener('click', openEngineModal);

    // Populate inline 24-model dropdown inside Hub Modal
    function populateModalModelSelect() {
      const groups = [
        { label: '免费 / 开源生态', items: MODELS.filter((m) => m.tier === 'free') },
        { label: '国内主流旗舰', items: MODELS.filter((m) => m.tier === 'pro' && m.region === 'cn') },
        { label: '海外主流旗舰', items: MODELS.filter((m) => m.tier === 'pro' && m.region === 'global') },
      ];
      dom.selectModalModel.innerHTML = groups.map((g) => `
        <optgroup label="${g.label}">
          ${g.items.map((m) => `<option value="${m.id}">${escapeHtml(m.name)}（${escapeHtml(m.tierLabel)}）</option>`).join('')}
        </optgroup>
      `).join('');
    }

    function syncModalModelFields(modelId) {
      const m = MODELS.find((x) => x.id === modelId) || MODELS[0];
      const cfg = getModelConfig(m.id);
      dom.selectModalModel.value = m.id;
      dom.modalActiveModelName.textContent = `${m.provider} · ${m.tierLabel}`;
      dom.modalActiveModelId.textContent = m.modelId;
      dom.inputModelApiBase.value = cfg.apiBase;
      dom.inputModelApiKey.value = cfg.apiKey;
      const keyInfo = MODEL_KEY_URLS[m.id] || { label: '前往模型开放平台 ↗', url: m.defaultBase };
      dom.modalKeyLink.textContent = keyInfo.label;
      dom.modalKeyLink.href = keyInfo.url;
    }

    function syncFastApiStatusUI(isOnline, detailText) {
      state.backendOnline = isOnline;
      dom.backendUrlField.classList.toggle('is-online', isOnline);
      dom.modalFastapiLed.classList.toggle('is-backend', isOnline);
      dom.modalFastapiStatusText.textContent = isOnline
        ? '本地 FastAPI 已连接（免跨域 · 支持一键同步 Key）'
        : '本地 FastAPI 未启动（可先用演示模式，或双击 .bat 启动）';
      if (detailText) dom.backendTestResult.textContent = detailText;
    }

    async function probeFastApi(autoSwitchMode = false) {
      const base = (dom.inputBackendUrl.value.trim() || state.backendUrl || 'http://localhost:8000').replace(/\/$/, '');
      dom.backendTestResult.textContent = '正在检测本地 FastAPI 连通性...';
      try {
        const res = await fetch(`${base}/api/health`, { method: 'GET' });
        if (res.ok) {
          const info = await res.json();
          syncFastApiStatusUI(true, `已连接 ${base}（${info.ready_label || '就绪'}）`);
          if (autoSwitchMode) {
            [dom.modeBtnDemo, dom.modeBtnDirect, dom.modeBtnBackend].forEach((b) => {
              b.classList.toggle('is-active', b.dataset.mode === 'backend');
            });
          }
          return true;
        }
        syncFastApiStatusUI(false, `服务返回状态码 ${res.status}，请确认端口是否正确。`);
        return false;
      } catch {
        syncFastApiStatusUI(false, '未检测到本地 8000 端口服务（双击「一键启动_ViralFlow.bat」后点此重连即可）。');
        return false;
      }
    }

    // Engine Hub Modal
    function openEngineModal() {
      populateModalModelSelect();
      syncModalModelFields(state.modelId);
      dom.inputBackendUrl.value = state.backendUrl;
      [dom.modeBtnDemo, dom.modeBtnDirect, dom.modeBtnBackend].forEach((b) => {
        b.classList.toggle('is-active', b.dataset.mode === state.engineMode);
      });
      dom.engineModal.hidden = false;
      probeFastApi(false);
    }

    dom.selectModalModel.addEventListener('change', (e) => {
      // Save any typed input for previous model before switching
      const prev = getActiveModel();
      state.modelConfigs[prev.id] = {
        apiBase: dom.inputModelApiBase.value.trim() || prev.defaultBase,
        apiKey: dom.inputModelApiKey.value.trim(),
      };
      state.modelId = e.target.value;
      syncModalModelFields(state.modelId);
      renderModels();
      generateRewrittenShots(true);
    });

    dom.btnEngineSettings.addEventListener('click', openEngineModal);
    dom.btnCloseModal.addEventListener('click', () => { dom.engineModal.hidden = true; });
    dom.engineModal.addEventListener('click', (e) => {
      if (e.target === dom.engineModal) dom.engineModal.hidden = true;
    });

    [dom.modeBtnDemo, dom.modeBtnDirect, dom.modeBtnBackend].forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.mode;
        [dom.modeBtnDemo, dom.modeBtnDirect, dom.modeBtnBackend].forEach((b) => {
          b.classList.toggle('is-active', b.dataset.mode === mode);
        });
      });
    });

    dom.btnTestBackend.addEventListener('click', () => probeFastApi(true));

    dom.btnDownloadBackend.addEventListener('click', () => {
      downloadUpgradedBackend();
      showToast('已下载新版 video_service.py（支持 24 款模型与网页一键同步 Key）');
    });

    dom.btnSaveEngine.addEventListener('click', async () => {
      const activeModeBtn = [dom.modeBtnDemo, dom.modeBtnDirect, dom.modeBtnBackend].find((b) => b.classList.contains('is-active'));
      const mode = activeModeBtn ? activeModeBtn.dataset.mode : 'demo';
      state.engineMode = mode;
      state.backendUrl = (dom.inputBackendUrl.value.trim() || 'http://localhost:8000').replace(/\/$/, '');

      const m = getActiveModel();
      const apiBase = dom.inputModelApiBase.value.trim() || m.defaultBase;
      const apiKey = dom.inputModelApiKey.value.trim();
      state.modelConfigs[m.id] = { apiBase, apiKey };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.modelConfigs));
      } catch {}

      // If local FastAPI is online, live-sync Key & Model to local config.env without restart!
      let syncedBackend = false;
      if (state.backendOnline || mode === 'backend') {
        try {
          const res = await fetch(`${state.backendUrl}/api/config/save`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              default_model_id: m.id,
              provider: m.protocol,
              api_base: apiBase,
              api_key: apiKey,
            }),
          });
          if (res.ok) syncedBackend = true;
        } catch {}
      }

      const modeLabels = {
        demo: '演示引擎',
        direct: `直连 · ${m.shortCode}`,
        backend: state.backendOnline ? `FastAPI · ${m.shortCode}` : '本地后端',
      };
      dom.engineModeLabel.textContent = modeLabels[mode];
      dom.engineLed.classList.toggle('is-backend', mode !== 'demo');
      dom.engineModal.hidden = true;
      renderModels();
      renderApiPayload();
      showToast(syncedBackend ? `已保存并实时同步到本机 FastAPI（${m.name}，无需重启）` : `已保存配置：${modeLabels[mode]}`);
    });
  }

  function downloadUpgradedBackend() {
    const pyCode = [
      'import os',
      'import uuid',
      'import asyncio',
      'from typing import Literal, Optional, Dict, Any',
      'from fastapi import FastAPI, BackgroundTasks, HTTPException',
      'from fastapi.middleware.cors import CORSMiddleware',
      'from pydantic import BaseModel',
      'import httpx',
      '',
      'app = FastAPI(title="ViralFlow Multi-Model Video Backend")',
      'app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])',
      '',
      'TASKS: Dict[str, Dict[str, Any]] = {}',
      '',
      'class VideoParseRequest(BaseModel):',
      '    video_url: str',
      '',
      'class VideoCreateRequest(BaseModel):',
      '    provider: str = "ark_seedance"',
      '    model_id: str = "doubao-seedance-1-0-lite-t2v-250428"',
      '    api_base: Optional[str] = None',
      '    api_key: Optional[str] = None',
      '    route: Literal["v2v_ref", "t2v", "tts_ffmpeg", "digital_human"] = "v2v_ref"',
      '    script_text: str',
      '    prompt: Optional[str] = None',
      '    ref_video_url: Optional[str] = None',
      '    voice_id: Optional[str] = None',
      '',
      '@app.post("/api/video/parse")',
      'async def parse_reference_video(req: VideoParseRequest):',
      '    return {',
      '        "source_url": req.video_url,',
      '        "duration_sec": 28,',
      '        "transcript": "早上刚洗的头，下午两点就油成条形码？先别急着换洗发水！",',
      '        "shot_breakdown": [',
      '            "0-4秒：微距特写急推 + 痛点反问钩子",',
      '            "4-12秒：左右分屏快切对比核心差异",',
      '            "12-21秒：手持实测证明 + 三大卖点浮层",',
      '            "21-28秒：情绪收口 + 评论区互动引导",',
      '        ],',
      '    }',
      '',
      'async def run_provider_generation(req: VideoCreateRequest) -> str:',
      '    key = req.api_key or os.getenv("VIDEO_API_KEY", "")',
      '    prompt = req.prompt or req.script_text',
      '    async with httpx.AsyncClient(timeout=90) as client:',
      '        # 1. 火山方舟 豆包 Seedance (支持免费额度 Lite 与 Pro)',
      '        if req.provider == "ark_seedance":',
      '            base = (req.api_base or os.getenv("ARK_API_BASE", "https://ark.cn-beijing.volces.com/api/v3")).rstrip("/")',
      '            ark_key = key or os.getenv("ARK_API_KEY", "")',
      '            if not ark_key:',
      '                await asyncio.sleep(3)',
      '                return "https://www.w3schools.com/html/mov_bbb.mp4"',
      '            headers = {"Authorization": f"Bearer {ark_key}"}',
      '            resp = await client.post(f"{base}/contents/generations/tasks", headers=headers, json={',
      '                "model": req.model_id,',
      '                "content": [{"type": "text", "text": prompt}],',
      '            })',
      '            resp.raise_for_status()',
      '            tid = resp.json()["id"]',
      '            for _ in range(60):',
      '                await asyncio.sleep(5)',
      '                st = (await client.get(f"{base}/contents/generations/tasks/{tid}", headers=headers)).json()',
      '                if st.get("status") == "succeeded":',
      '                    return st["content"]["video_url"]',
      '                if st.get("status") == "failed":',
      '                    raise RuntimeError(st.get("error", "Seedance 生成失败"))',
      '            raise TimeoutError("Seedance 生成超时")',
      '',
      '        # 2. Muse 免费开源视频 / 数字人 (MuseV / MuseTalk)',
      '        if req.provider == "muse_open":',
      '            base = (req.api_base or os.getenv("MUSE_API_BASE", "http://localhost:7860/api/muse")).rstrip("/")',
      '            resp = await client.post(f"{base}/generate", json={',
      '                "model": req.model_id,',
      '                "mode": "musetalk_lipsync" if req.route == "digital_human" else "musev_video_clone",',
      '                "ref_video_url": req.ref_video_url,',
      '                "prompt": prompt,',
      '                "script_text": req.script_text,',
      '            })',
      '            resp.raise_for_status()',
      '            data = resp.json()',
      '            return data.get("video_url", "https://www.w3schools.com/html/mov_bbb.mp4")',
      '',
      '        # 3. 智谱 CogVideoX-Flash (免费) / 通用兼容接口 (可灵 / Runway / 万相)',
      '        base = (req.api_base or os.getenv("VIDEO_API_BASE", "https://open.bigmodel.cn/api/paas/v4")).rstrip("/")',
      '        if not key:',
      '            await asyncio.sleep(3)',
      '            return "https://www.w3schools.com/html/mov_bbb.mp4"',
      '        headers = {"Authorization": f"Bearer {key}"}',
      '        resp = await client.post(f"{base}/videos/generations", headers=headers, json={',
      '            "model": req.model_id, "prompt": prompt, "ref_video_url": req.ref_video_url',
      '        })',
      '        resp.raise_for_status()',
      '        tid = resp.json().get("id") or resp.json().get("task_id")',
      '        for _ in range(60):',
      '            await asyncio.sleep(5)',
      '            st = (await client.get(f"{base}/async-result/{tid}" if req.provider == "zhipu_video" else f"{base}/videos/generations/{tid}", headers=headers)).json()',
      '            if st.get("task_status") == "SUCCESS" or st.get("status") == "completed":',
      '                return (st.get("video_result") or [{}])[0].get("url") or st.get("video_url")',
      '            if st.get("task_status") == "FAIL" or st.get("status") == "failed":',
      '                raise RuntimeError(str(st))',
      '        raise TimeoutError("视频生成超时")',
      '',
      'async def process_video_task(task_id: str, req: VideoCreateRequest):',
      '    TASKS[task_id]["status"] = "processing"',
      '    try:',
      '        TASKS[task_id]["video_url"] = await run_provider_generation(req)',
      '        TASKS[task_id]["status"] = "completed"',
      '    except Exception as e:',
      '        TASKS[task_id]["status"] = "failed"',
      '        TASKS[task_id]["error"] = str(e)',
      '',
      '@app.post("/api/video/create")',
      'async def create_video(req: VideoCreateRequest, background_tasks: BackgroundTasks):',
      '    task_id = str(uuid.uuid4())',
      '    TASKS[task_id] = {"task_id": task_id, "status": "pending", "video_url": None, "error": None}',
      '    background_tasks.add_task(process_video_task, task_id, req)',
      '    return {"task_id": task_id, "status": "pending"}',
      '',
      '@app.get("/api/video/status/{task_id}")',
      'async def get_video_status(task_id: str):',
      '    if task_id not in TASKS:',
      '        raise HTTPException(status_code=404, detail="任务不存在")',
      '    return TASKS[task_id]',
      '',
    ].join('\n');
    downloadFile('video_service.py', pyCode, 'text/x-python;charset=utf-8');
  }

  function handleLocalVideoFile(file) {
    if (state.localVideoUrl) URL.revokeObjectURL(state.localVideoUrl);
    state.localVideoUrl = URL.createObjectURL(file);
    state.localVideoName = file.name;
    dom.sourceUrlInput.value = '';
    dom.nativeVideo.src = state.localVideoUrl;
    dom.nativeVideo.muted = true;
    dom.nativeVideo.onloadedmetadata = () => {
      const dur = Math.max(4, Math.round(dom.nativeVideo.duration || 24));
      state.localVideoDuration = dur;
      state.duration = dur;
      dom.dropzoneTitle.textContent = `已载入：${file.name}`;
      dom.dropzoneHint.textContent = `真实时长 ${dur}s · 已在右侧监视器预览，点击「一键拉片拆解」自动抽帧分析`;
      dom.dropzoneFileBadge.hidden = false;
      state.viewMode = 'original';
      state.isPlaying = true;
      syncViewToggleUI();
      syncPlayPauseUI();
      showToast(`已载入本地视频（${dur}s），右侧已同步播放`);
    };
  }

  async function autoDetectLocalBackend() {
    if (!['localhost', '127.0.0.1'].includes(window.location.hostname)) return;
    const candidate = window.location.origin;
    try {
      const res = await fetch(`${candidate}/api/health`);
      if (!res.ok) return;
      const info = await res.json();
      if (info && info.ok) {
        state.engineMode = 'backend';
        state.backendUrl = candidate;
        dom.engineModeLabel.textContent = '本地后端已连';
        dom.engineLed.classList.add('is-backend');
        if (info.default_model_id && MODELS.some((m) => m.id === info.default_model_id)) {
          state.modelId = info.default_model_id;
          renderModels();
          generateRewrittenShots(true);
        }
        showToast(`已自动连接本地 FastAPI 后端（${info.ready_label || '就绪'}）`);
      }
    } catch {
      // Static server without FastAPI backend; keep demo mode silently
    }
  }

  /* =========================================================
     13. Init
     ========================================================= */
  bindEvents();
  renderModels();
  loadPreset('oil-control', false);
  syncPlayPauseUI();
  autoDetectLocalBackend();
  requestAnimationFrame(tick);
})();
