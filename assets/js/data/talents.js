// File: assets/js/data/talents.js

export const divisions = [
  {
    id: 'actor',
    name: '女優',
    english: 'ACTORS'
  },
  {
    id: 'voice',
    name: '声優',
    english: 'VOICE'
  },
  {
    id: 'liver',
    name: 'ライバー',
    english: 'LIVE'
  },
  {
    id: 'idol',
    name: 'アイドル',
    english: 'IDOL'
  },
  {
    id: 'gravure',
    name: 'グラビア',
    english: 'GRAVURE'
  }
];

/*
 * status:
 * active  現所属。人数集計と一覧に表示。
 * archive 過去の所属。現所属一覧から除外。
 * draft   非公開。個人ページも表示しない。
 *
 * images:
 * hero   個人ページのヒーロー。2:3。
 * photos 追加写真3枚。すべて2:3。
 *
 * 一覧の写真にはphotosの1枚目を使用するため、
 * 必要な写真は1人につき合計4枚です。
 */

function talent(data) {
  const path = `assets/images/talents/${data.id}/${data.id}`;

  return {
    status: 'active',
    group: null,
    aliases: [],
    images: {
      hero: `${path}-hero.png`,
      photos: [
        `${path}-portrait.png`,
        `${path}-02.png`,
        `${path}-03.png`
      ]
    },
    ...data
  };
}

export const talents = [
  talent({
    id: 'tsukishiro-rin',
    name: '月城 凛',
    nameEn: 'TSUKISHIRO RIN',
    initial: 'R',
    division: 'actor',
    birthday: '1999年11月18日',
    birthplace: '東京都',
    height: '167cm',
    interests: '現代文学、フィルム写真',
    skills: '日本舞踊、朗読',
    introduction:
      '舞台で培った身体表現と、静かな感情の変化を捉える演技を持ち味とする。映像と舞台の両方に取り組み、人物の背景を丁寧に掘り下げた役づくりを大切にしている。',
    works: [
      {
        year: '2026',
        category: 'FILM',
        title: '映画『余白の季節』',
        role: '佐伯 梓 役'
      },
      {
        year: '2025',
        category: 'STAGE',
        title: '舞台『夜明けの手紙』',
        role: '主演・水野 灯 役'
      }
    ]
  }),

  talent({
    id: 'himuro-akari',
    name: '氷室 あかり',
    nameEn: 'HIMURO AKARI',
    initial: 'A',
    division: 'actor',
    birthday: '2002年7月9日',
    birthplace: '北海道',
    height: '164cm',
    interests: '喫茶店巡り、散歩',
    skills: 'ピアノ、スキー',
    introduction:
      '自然体の佇まいと、日常の会話に温度を与える演技が特徴。短編映画への出演をきっかけに活動を広げ、映像作品を中心に経験を重ねている。',
    works: [
      {
        year: '2026',
        category: 'DRAMA',
        title: 'ドラマ『まちの灯り』',
        role: '藤野 菜月 役'
      },
      {
        year: '2025',
        category: 'FILM',
        title: '短編映画『雪どけの朝』',
        role: '主演・小野 遥 役'
      }
    ]
  }),

  talent({
    id: 'asuka-kotori',
    name: '飛鳥 ことり',
    nameEn: 'ASUKA KOTORI',
    initial: 'K',
    division: 'actor',
    birthday: '2003年5月21日',
    birthplace: '埼玉県',
    height: '158cm',
    interests: 'ミュージカル鑑賞、料理',
    skills: 'ジャズダンス、歌唱',
    introduction:
      '歌とダンスを軸に舞台で活動。明るさだけでなく、迷いや葛藤を率直に表現する姿勢を大切にする。ストレートプレイや映像作品にも挑戦している。',
    works: [
      {
        year: '2026',
        category: 'STAGE',
        title: 'ミュージカル『風のアトリエ』',
        role: 'ミナ 役'
      },
      {
        year: '2025',
        category: 'STAGE',
        title: '舞台『春を待つ部屋』',
        role: '高瀬 由衣 役'
      }
    ]
  }),

  talent({
    id: 'hasumi-shiori',
    name: '蓮見 詩織',
    nameEn: 'HASUMI SHIORI',
    initial: 'S',
    division: 'actor',
    birthday: '2004年9月14日',
    birthplace: '静岡県',
    height: '162cm',
    interests: '詩集、植物の世話',
    skills: '朗読、クラシックバレエ',
    introduction:
      '朗読と小劇場での活動を経て所属。言葉の間や視線の変化を大切にし、舞台・映像・音声表現を横断して、自分に合った表現を探求している。',
    works: [
      {
        year: '2026',
        category: 'STAGE',
        title: '舞台『透明な庭』',
        role: '森下 栞 役'
      },
      {
        year: '2025',
        category: 'READING',
        title: '朗読公演『星を編む夜』',
        role: '語り手'
      }
    ]
  }),

  talent({
    id: 'nanase-kotone',
    name: '七瀬 ことね',
    nameEn: 'NANASE KOTONE',
    initial: 'K',
    division: 'voice',
    birthday: '2001年2月16日',
    birthplace: '神奈川県',
    height: '157cm',
    interests: 'ゲーム、音声編集',
    skills: 'キャラクターボイス、歌唱',
    introduction:
      '透明感のある声と軽快な掛け合いを持ち味に、アニメ・ゲーム・音声作品へ出演。動画発信にも取り組み、声の表現を身近に感じてもらえる活動を続ける。',
    works: [
      {
        year: '2026',
        category: 'ANIME',
        title: 'アニメ『星巡りのアトリエ』',
        role: 'ルカ 役'
      },
      {
        year: '2025',
        category: 'GAME',
        title: 'ゲーム『リトル・オービット』',
        role: 'ミオ 役'
      }
    ]
  }),

  talent({
    id: 'asakura-sara',
    name: '朝倉 紗良',
    nameEn: 'ASAKURA SARA',
    initial: 'S',
    division: 'voice',
    birthday: '2002年10月4日',
    birthplace: '福岡県',
    height: '160cm',
    interests: 'ラジオ、パン作り',
    skills: 'ナレーション、博多弁',
    introduction:
      '落ち着いた声の質感を生かし、ナレーションとキャラクターボイスで活動。配信では親しみやすい語り口を見せ、声を通じた丁寧なコミュニケーションを大切にしている。',
    works: [
      {
        year: '2026',
        category: 'NARRATION',
        title: '紀行番組『小さな駅の向こう』',
        role: 'ナレーション'
      },
      {
        year: '2025',
        category: 'AUDIO',
        title: '音声ドラマ『雨の図書室』',
        role: '川瀬 文 役'
      }
    ]
  }),

  talent({
    id: 'yukishiro-suzu',
    name: '雪代 すず',
    nameEn: 'YUKISHIRO SUZU',
    initial: 'S',
    division: 'voice',
    birthday: '2004年12月8日',
    birthplace: '長野県',
    height: '154cm',
    interests: '絵本、野鳥観察',
    skills: '少年役、フルート',
    introduction:
      '柔らかな声と芯のある少年役を得意とする。役の年齢や性格に先入観を持たず、作品の中でその人物が何を感じているかを丁寧に考えながら演じる。',
    works: [
      {
        year: '2026',
        category: 'ANIME',
        title: 'アニメ『雲の上の郵便局』',
        role: 'トト 役'
      },
      {
        year: '2025',
        category: 'GAME',
        title: 'ゲーム『フォレスト・ノート』',
        role: 'フィン 役'
      }
    ]
  }),

  talent({
    id: 'hojo-mari',
    name: '北條 まり',
    nameEn: 'HOJO MARI',
    initial: 'M',
    division: 'liver',
    group: 'BLOOM Live',
    aliases: ['北条まり', 'ほうじょうまり'],
    birthday: '2004年3月3日',
    birthplace: '大阪府',
    height: '156cm',
    interests: 'FPS、たこ焼き屋巡り、お笑い',
    skills: 'ゲーム実況、関西弁トーク',
    introduction:
      'FPSのガチプレイと、関西弁のマシンガントークが持ち味のストリーマー。個人での実況活動を経て2024年に加入。ゲームの面白さと、同じ時間を過ごす楽しさを届けている。',
    works: [
      {
        year: '2026',
        category: 'EVENT',
        title: 'LUMINOUS GALA 2026',
        role: 'ゲームエキシビションMC・プレイヤー'
      },
      {
        year: '2026',
        category: 'TIE-UP',
        title: '新作FPS『アサルト・コア』',
        role: '公式先行プレイ配信'
      },
      {
        year: '2025',
        category: 'EVENT',
        title: '超・ゲームフェス2025',
        role: 'メインステージゲスト'
      }
    ]
  }),

  talent({
    id: 'minase-coco',
    name: '水無瀬 ここ',
    nameEn: 'MINASE COCO',
    initial: 'C',
    division: 'liver',
    group: 'BLOOM Live',
    birthday: '2003年8月25日',
    birthplace: '愛知県',
    height: '159cm',
    interests: 'インディーゲーム、イラスト',
    skills: '参加型企画、動画編集',
    introduction:
      '視聴者参加型のゲーム配信と、穏やかな雑談を中心に活動。初めて訪れた人も参加しやすい場づくりを心がけ、配信企画から動画編集まで幅広く手がける。',
    works: [
      {
        year: '2026',
        category: 'STREAM',
        title: 'COCO PLAY ROOM',
        role: '企画・レギュラー配信'
      },
      {
        year: '2025',
        category: 'EVENT',
        title: 'インディーゲーム・ウィーク',
        role: '紹介配信パーソナリティ'
      }
    ]
  }),

  talent({
    id: 'misono-hiyori',
    name: '美園 ひより',
    nameEn: 'MISONO HIYORI',
    initial: 'H',
    division: 'idol',
    group: 'ルミナス5',
    aliases: ['LUMINA5', 'LUMINA✦5'],
    birthday: '2002年4月12日',
    birthplace: '千葉県',
    height: '160cm',
    interests: '散歩、カフェ巡り',
    skills: '歌唱、振付の構成',
    introduction:
      'ルミナス5のセンター。明るい歌声と観客にまっすぐ届くパフォーマンスでグループを支える。一人ひとりの個性が見えるステージを目指している。',
    works: [
      {
        year: '2026',
        category: 'LIVE',
        title: 'ルミナス5「OUR LIGHT」',
        role: 'ライブ出演'
      },
      {
        year: '2026',
        category: 'STAGE',
        title: 'LUMINOUS GALA 2026',
        role: 'ルミナス5として出演'
      }
    ]
  }),

  talent({
    id: 'momose-rinka',
    name: '百瀬 凛花',
    nameEn: 'MOMOSE RINKA',
    initial: 'R',
    division: 'idol',
    group: 'ルミナス5',
    aliases: ['LUMINA5', 'LUMINA✦5'],
    birthday: '2003年6月7日',
    birthplace: '東京都',
    height: '163cm',
    interests: 'ダンス映像鑑賞、写真',
    skills: 'ジャズダンス',
    introduction:
      'しなやかなダンスと落ち着いた表現を持ち味とするルミナス5のメンバー。楽曲ごとの世界観を、姿勢や指先まで含めて表現することを大切にしている。',
    works: [
      {
        year: '2026',
        category: 'LIVE',
        title: 'ルミナス5「OUR LIGHT」',
        role: 'ライブ出演'
      },
      {
        year: '2026',
        category: 'STAGE',
        title: 'LUMINOUS GALA 2026',
        role: 'ルミナス5として出演'
      }
    ]
  }),

  talent({
    id: 'takamine-luna',
    name: '高峰 るな',
    nameEn: 'TAKAMINE LUNA',
    initial: 'L',
    division: 'idol',
    group: 'ルミナス5',
    aliases: ['LUMINA5', 'LUMINA✦5'],
    birthday: '2003年11月3日',
    birthplace: '神奈川県',
    height: '165cm',
    interests: '天体観測、音楽鑑賞',
    skills: 'ハーモニー、ギター',
    introduction:
      '伸びやかな歌声で楽曲に奥行きを与えるルミナス5のメンバー。アコースティックな表現にも関心を持ち、音楽を通じた新しい挑戦を続けている。',
    works: [
      {
        year: '2026',
        category: 'LIVE',
        title: 'ルミナス5「OUR LIGHT」',
        role: 'ライブ出演'
      },
      {
        year: '2026',
        category: 'STAGE',
        title: 'LUMINOUS GALA 2026',
        role: 'ルミナス5として出演'
      }
    ]
  }),

  talent({
    id: 'azusa-mei',
    name: '梓 めい',
    nameEn: 'AZUSA MEI',
    initial: 'M',
    division: 'idol',
    group: 'ルミナス5',
    aliases: ['LUMINA5', 'LUMINA✦5'],
    birthday: '2004年5月30日',
    birthplace: '埼玉県',
    height: '155cm',
    interests: 'お菓子作り、手帳',
    skills: 'リズムダンス、イラスト',
    introduction:
      '軽やかな動きと豊かな表情が特徴のルミナス5のメンバー。ライブの一体感を大切にし、日々の発信でも等身大の言葉を届けている。',
    works: [
      {
        year: '2026',
        category: 'LIVE',
        title: 'ルミナス5「OUR LIGHT」',
        role: 'ライブ出演'
      },
      {
        year: '2026',
        category: 'STAGE',
        title: 'LUMINOUS GALA 2026',
        role: 'ルミナス5として出演'
      }
    ]
  }),

  talent({
    id: 'hoshikawa-yuzuki',
    name: '星川 柚月',
    nameEn: 'HOSHIKAWA YUZUKI',
    initial: 'Y',
    division: 'idol',
    group: 'ルミナス5',
    aliases: ['LUMINA5', 'LUMINA✦5'],
    birthday: '2004年1月19日',
    birthplace: '茨城県',
    height: '158cm',
    interests: 'アニメ、読書',
    skills: 'キャラクターボイス、歌唱',
    introduction:
      'ルミナス5としての活動に加え、声の表現にも取り組む。楽曲の物語を読み解き、声色や表情で伝えるパフォーマンスを得意とする。',
    works: [
      {
        year: '2026',
        category: 'LIVE',
        title: 'ルミナス5「OUR LIGHT」',
        role: 'ライブ出演'
      },
      {
        year: '2025',
        category: 'AUDIO',
        title: '音声ドラマ『午後の星座』',
        role: '天野 ユズ 役'
      }
    ]
  }),

  talent({
    id: 'refrain-kanon',
    name: 'カノン',
    nameEn: 'KANON',
    initial: 'K',
    division: 'idol',
    group: 'リフレイン',
    aliases: ['かのん', 'refrain'],
    birthday: '2001年9月6日',
    birthplace: '京都府',
    height: '164cm',
    interests: '映画、古着',
    skills: '歌唱、作詞',
    introduction:
      '二人組ユニット・リフレインのボーカル。言葉の余韻を大切にした歌唱を軸に、レイとの対照的な個性を生かしたステージをつくる。',
    works: [
      {
        year: '2026',
        category: 'LIVE',
        title: 'リフレイン「Echoes in the Room」',
        role: 'ライブ出演'
      },
      {
        year: '2026',
        category: 'STAGE',
        title: 'LUMINOUS GALA 2026',
        role: 'リフレインとして出演'
      }
    ]
  }),

  talent({
    id: 'refrain-rei',
    name: 'レイ',
    nameEn: 'REI',
    initial: 'R',
    division: 'idol',
    group: 'リフレイン',
    aliases: ['れい', 'refrain'],
    birthday: '2002年2月22日',
    birthplace: '兵庫県',
    height: '168cm',
    interests: '現代アート、散歩',
    skills: 'コンテンポラリーダンス',
    introduction:
      '身体表現と空間の使い方を得意とするリフレインのメンバー。カノンの歌声と響き合う動きで、二人ならではの世界観を描く。',
    works: [
      {
        year: '2026',
        category: 'LIVE',
        title: 'リフレイン「Echoes in the Room」',
        role: 'ライブ出演'
      },
      {
        year: '2026',
        category: 'STAGE',
        title: 'LUMINOUS GALA 2026',
        role: 'リフレインとして出演'
      }
    ]
  }),

  talent({
    id: 'pastel-rin',
    name: 'Rin',
    nameEn: 'RIN',
    initial: 'R',
    division: 'idol',
    group: 'パステル',
    aliases: ['りん', 'リン', 'pastel'],
    birthday: '2003年3月17日',
    birthplace: '東京都',
    height: '157cm',
    interests: '雑貨集め、ポラロイド写真',
    skills: 'ダンス、衣装アレンジ',
    introduction:
      '二人組ユニット・パステルのメンバー。軽やかなダンスと親しみやすい表情で、日常に色を添えるようなステージを届ける。',
    works: [
      {
        year: '2026',
        category: 'LIVE',
        title: 'パステル「Daylight Picnic」',
        role: 'ライブ出演'
      },
      {
        year: '2026',
        category: 'STAGE',
        title: 'LUMINOUS GALA 2026',
        role: 'パステルとして出演'
      }
    ]
  }),

  talent({
    id: 'pastel-yui',
    name: 'Yui',
    nameEn: 'YUI',
    initial: 'Y',
    division: 'idol',
    group: 'パステル',
    aliases: ['ゆい', 'ユイ', 'pastel'],
    birthday: '2003年12月1日',
    birthplace: '神奈川県',
    height: '161cm',
    interests: 'パン屋巡り、手芸',
    skills: '歌唱、ピアノ',
    introduction:
      '柔らかな歌声でパステルの音楽を支える。Rinとの自然な掛け合いを大切にし、観客が気負わず楽しめるライブを目指している。',
    works: [
      {
        year: '2026',
        category: 'LIVE',
        title: 'パステル「Daylight Picnic」',
        role: 'ライブ出演'
      },
      {
        year: '2026',
        category: 'STAGE',
        title: 'LUMINOUS GALA 2026',
        role: 'パステルとして出演'
      }
    ]
  }),

  talent({
    id: 'aoi-noa',
    name: '葵井 のあ',
    nameEn: 'AOI NOA',
    initial: 'N',
    division: 'gravure',
    birthday: '2002年8月11日',
    birthplace: '神奈川県',
    height: '163cm',
    interests: '写真集、海辺の散歩',
    skills: 'ポージング、水泳',
    introduction:
      '自然光の中で見せる飾らない表情を持ち味に、雑誌・写真集で活動。配信にも取り組み、写真と言葉の両方で等身大の魅力を伝えている。',
    works: [
      {
        year: '2026',
        category: 'PHOTOBOOK',
        title: '写真集『BETWEEN』',
        role: '出演'
      },
      {
        year: '2025',
        category: 'MAGAZINE',
        title: '雑誌『PORTRAIT DAYS』',
        role: '巻頭グラビア'
      }
    ]
  }),

  talent({
    id: 'yuzuki-sana',
    name: '柚木 さな',
    nameEn: 'YUZUKI SANA',
    initial: 'S',
    division: 'gravure',
    birthday: '2003年6月24日',
    birthplace: '静岡県',
    height: '159cm',
    interests: '旅行、喫茶店',
    skills: 'バドミントン、料理',
    introduction:
      '清潔感のある佇まいと、ふとした瞬間の表情が特徴。ロケーションと調和する写真表現を大切にし、雑誌や写真集を中心に活動している。',
    works: [
      {
        year: '2026',
        category: 'PHOTOBOOK',
        title: '写真集『朝の輪郭』',
        role: '出演'
      },
      {
        year: '2025',
        category: 'MAGAZINE',
        title: '雑誌『SLOW PORTRAIT』',
        role: '撮り下ろしグラビア'
      }
    ]
  })
];