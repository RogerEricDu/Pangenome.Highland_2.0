<template>
  <div class="container" style="padding: 2rem;width: 90%;max-width: 1300px">
    <h1>High-Altitude Population</h1>
    <hr class="hr">
    <div class="card mb-3" style="height: 450px;margin-bottom: 2rem" v-for="s in speakers" v-bind:key="s.name">
      <div class="row g-0">
        <div class="col-md-3">
          <img
              :src="s.img"
              class="img-fluid rounded-start"
              alt="..."
              style="height: 445px;width: 350px"
          >
        </div>
        <div class="col-md-9">
          <div class="card-body">
            <h5 class="card-title" style="font-size: 2rem;font-weight: 650;margin-bottom: 10px">{{ s.name }}</h5>
            <p class="card-text" style="font-size: 1.1rem;margin-bottom: 5px;color: #424242;">{{ s.affiliation1 }}</p>
            <!--            <p class="card-text" style="font-size: 1rem;margin-bottom: 3px;font-weight: 350;color: #e8701a">-->
            <!--              {{ s.affiliation2 }}</p>-->
            <!--            <p class="card-text" style="font-size: 1.15rem;margin-bottom: 7px">{{ s.affiliation3 }}</p>-->
            <p class="card-text" style="font-size: 1rem;text-align: justify;color: #424242;margin-bottom: 3px">
              {{ s.description }}</p>

            <p style="margin: 0;">
              <a
                  v-show="s.link"
                  :href="s.link"
                  class="link-primary link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover"
              >
                Wikipedia
              </a>
              <a
                  v-show="s.link2"
                  style="color: #3b5079">
                ·
              </a>
              <a
                  v-show="s.link2"
                  :href="s.link2"
                  class="link-primary link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover"
              >
                Search in PGG.Population
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ConfSpeakers',
  data() {
    return {
      speakers: [
        {
          name: "Tibetan people",
          img: require('@/assets/img/population/tibetan1.jpg'),
          description: "Tibetans (Tibetan: བོད་པ་)  are the indigenous people of the Qinghai-Tibet Plateau. " +
              "In China, they are mainly distributed in the Tibet Autonomous Region, Qinghai Province, western Sichuan Province, Diqing, Yunnan, Gannan, Gansu and other regions. " +
              "In addition, Tibetans are also distributed in India, Bhutan, the United States, Canada, Europe, Australia and other regions. " +
              "Lhasa is a holy place in the hearts of Tibetans. " +
              "Tibetans are one of the oldest ethnic groups in China and South Asia. " +
              // "After the establishment of Tibet in the early 7th century, the contact between Tibet and the Tang Dynasty became increasingly frequent. " +
              // "From the 10th century to the 16th century, it was the period of prosperity of ancient Tibetan culture. " +
              "Tibetans have their own language and writing. Tibetan language belongs to the Tibetan branch of the Tibeto-Burman language family of the Sino-Tibetan language family, and is divided into three dialects: Weizang, Kham and Amdo. " +
              "Tibetans generally believe in Tibetan Buddhism. Buddhism was introduced to Tubo from Tianzhu in the seventh century AD and has a history of more than 1,400 years. " +
              "The Tibetan people have created a splendid national culture and left extremely rich cultural heritage in literature, music, dance, painting, sculpture, architectural art and other aspects. Tibetan carving skills are superb. " +
              "In addition, Tibetan opera is unique and Tibetan medicine is also an important heritage of mankind.",
          affiliation1: "Qinghai-Tibet Plateau",
          affiliation2: "Samples collected from altitudes of 2300 to 4000 meters.",
          affiliation3: "The Centre for Microbes, Development and Health, Shanghai Institue of Immunity and Infection Chinese Academy of Sciences ",
          affiliation4: "",
          link: "https://en.wikipedia.org/wiki/Tibetan_people",
          link2: "https://pog.fudan.edu.cn/population/population/Tibetan?id=POP00001",

        },
        {
          name: "Sherpa people",
          img: require('@/assets/img/population/sherpa2.jpg'),
          description: "The Sherpa people (Standard Tibetan: ཤར་པ།, romanized: shar pa) are one of the Tibetan ethnic groups native to the most mountainous regions of Nepal, India, and the Tibetan Autonomous Region of China.\n" +
              "\n" +
              "The majority of Sherpas live in the eastern regions of Nepal, namely the Solukhumbu (Khumbu and Pharak), Khatra, Kama, Rolwaling and Barun Valley. Although, some live north of Kathmandu, Nepal in the Bigu and Helambu regions. They can also be found in Tingri County, Bhutan, the Indian states of Sikkim, and northern portions of West Bengal, specifically the Darjeeling and Kalimpong districts.\n" +
              "\n" +
              "In these regions, Sherpas establish monasteries called gompas where they practice their local traditions. Tengboche was the first celibate monastery in Solu-Khumbu.\n" +
              "\n" +
              "The Sherpa language belongs to the southern branch of the Tibeto-Burman languages, mixed with Eastern Tibetan (Khams Tibetan) and central Tibetan dialects. However, this language is separate from Lhasa Tibetan and is unintelligible to Lhasa speakers.\n" +
              "\n" +
              "Sherpa migration has significantly increased in recent years, especially in the United States. New York City has the largest Sherpa community with a population of approximately 16,000 people. Contrastingly, the 2011 Nepal census recorded 512,946 Sherpas within its borders.\n" +
              "\n" +
              "Members of the Sherpa nation are known for their skills in mountaineering as a livelihood.",
          // "The Sherpas (Standard Tibetan: ཤར་པ་, romanized: shar pa) are one of the Tibetan ethnic groups native to the most mountainous regions of Nepal and Tibetan Autonomous Region. The term sherpa derives from the Tibetan-language words shar (ཤར, 'east') and pa (པ 'people'), which refer to their geographical origin in eastern Tibet.",
          affiliation1: "Qinghai-Tibet Plateau",
          affiliation2: "Samples collected from altitudes of 2300 to 4000 meters.",
          affiliation3: "",
          affiliation4: "",
          link: "https://en.wikipedia.org/wiki/Sherpa_people",
          link2: "https://pog.fudan.edu.cn/population/population/Sherpa?id=POP00002",

        },
        {
          name: "Deng people",
          img: require('@/assets/img/population/deng1.jpg'),
          description: "The Mishmi people are an ethnic group of Tibet and Arunachal Pradesh, India. The area is known as the Mishmi Hills. Only one group, called the Deng, occupy Zayu County in southern Tibet. The Mishmi consist of four tribes: Idu Mishmi (Idu Lhoba); Digaro tribe (Taraon, Darang Deng), Miju Mishmi (Kaman Deng), and the Deng Mishmi. The four sub-divisions of the tribe emerged due to the geographical distribution, but racially all the four groups are of the same stock. The Idu are also known as Yidu Lhoba in Tibet and often referred as Chulikatas in Assam. The Idus are primarily concentrated in the Upper Dibang Valley and Lower Dibang Valley district and parts of the northern part of Lohit district of Arunachal Pradesh in India. Taraon, also called Digaru Mishmis, are distributed in the hill and the foothills between the Dibang, Digaru and the Lohit rivers. Kamans are also known as the Miju Mishmis; they live between the Lohit and the Kambang rivers in the foothills and in the Mishmi Hills on both sides of the Lohit river right up to the frontiers to Rima river. There are around 30,000 of them in Arunachal Pradesh.",
          // "The Deng people, also known as Mishmi, subsist on primitive agriculture accompanied by occasional hunter–gatherer activities in the Yarlung Zangbo Grand Canyon in the southern Qinghai–Tibet Plateau. Their linguistic and religious (nature worship) characteristics distinguish them from the Tibetan Bodish languages and Buddhism (Zhou and Ma 2019). Due to their isolated settlement, the origin of the Deng people and their genetic relationship with nearby Tibeto-Burman populations, such as Tibetans (TIB) and Sherpas (SHP), are largely underinvestigated. ",
          affiliation1: "Qinghai-Tibet Plateau",
          affiliation2: "Samples collected from altitudes of 2300 to 4000 meters.",
          affiliation3: "",
          affiliation4: "",
          link: "https://zh.wikipedia.org/wiki/%E5%83%9C%E4%BA%BA",

        },
        {
          name: "Lhoba people",
          img: require('@/assets/img/population/luoba1.jpg'),
          description:
          // "Lhoba[a] (English translation: Southerners; Chinese: 珞巴; pinyin: Luòbā; Standard Tibetan: ལྷོ་པ།) is any of a diverse amalgamation of Sino-Tibetan-speaking tribespeople living in and around Pemako, a region in southeastern Tibet including Mainling, Medog and Zayü counties of Nyingchi and Lhünzê County of Shannan, Tibet.\n" +
          // "\n" +
          // "In 1965 the Chinese government officially recognised Lhoba as one of the 56 ethnic groups in China. Lhobas are one of the smallest ethnic minority groups in China. Numbering 4,237 people, they make up about 0.1% of the population of the Tibet Autonomous Region. Lhoba is the Tibetan exonym for the inhabitants of the Lhoyü region. The name means \"southerners\".",
              "The Luoba people are an ethnic minority in China. The Luoba people are mainly distributed in the Luoyu area between Chayu in the east and Menyu in the west. They are mainly engaged in agriculture and hunting. The Luoba people have their own language, which basically uses Tibetan. The Luoba language belongs to the Tibeto-Burman language family of the Sino-Tibetan language family. Most of the Luoba people live in the mountains and valleys west of the great bend of the Yarlung Zangbo River. Until the mid-20th century, the Luoba society was still in the late stage of primitive society, and it is still followed today. The Luoba people continue their cultural traditions by relying on oral traditions passed down from generation to generation.",
          affiliation1: "Qinghai-Tibet Plateau",
          affiliation2: "Samples collected from altitudes of 2300 to 4000 meters.",
          affiliation3: "",
          affiliation4: "",
          link: "https://en.wikipedia.org/wiki/Lhoba_people",
          // link2: "https://en.wikipedia.org/wiki/Lhoba_people",
        },

        {
          name: "Monba people",
          img: require('@/assets/img/population/monba1.jpg'),
          description: "Leo Speidel is a Sir Henry Wellcome fellow at University College London, he develops statistical methods for reconstructing this history, scalable to the largest genomic datasets, which now comprise more than 100,000 individuals and record genetic diversity on an unprecedented scale. He is interested in uncovering how different evolutionary forces have shaped today’s observed genetic variation, from which we can learn about our shared evolutionary history and the impact of genetic variation on our health.",
          affiliation1: "Qinghai-Tibet Plateau",
          affiliation2: "Samples collected from altitudes of 2300 to 4000 meters.",
          affiliation3: "",
          affiliation4: "",
          link: "https://en.wikipedia.org/wiki/Monpa_people",
        },


        {
          name: "Gongbo people",
          img: require('@/assets/img/population/gongbo1.jpg'),
          description: "QI Ting is a Research Associate Professor at the School of Life Sciences, Westlake University, China. She received her PhD in 2016 from Zhejiang University, China, before undertaking postdoctoral research at the Institute for Molecular Bioscience, The University of Queensland, Australia. Trained in statistical genetics, her research focuses on understanding the genetic basis of molecular phenotypes and their link to complex diseases, leveraging multi-omics data to discover gene targets for human diseases, and developing novel statistical methods and tools to disentangle the regulatory mechanisms underlying the diseases. To date, she has published 25 papers with 2497 citations, including six first-author papers in high-impact journals such as Nature Genetics and Nature Communications, as well as collaborative research papers in top journals such as Nature and Cancer Research.",
          affiliation1: "Qinghai-Tibet Plateau",
          affiliation2: "Samples collected from altitudes of 2300 to 4000 meters.",
          affiliation3: "",
          affiliation4: "",
          link: "",

        },
        {
          name: "Balti people",
          img: require('@/assets/img/population/balti1.jpg'),
          description: "The Baltis are a Tibetic ethnic group who are native to the Pakistani-administered territory of Gilgit−Baltistan and the Indian-administered territory of Ladakh, predominantly in the Kargil district with smaller concentrations present in the Leh district. Outside of the Kashmir region, Baltis are scattered throughout Pakistan, with the majority of the diaspora inhabiting prominent urban centres such as Lahore, Karachi, Islamabad and Rawalpindi.",
          affiliation1: "Qinghai-Tibet Plateau",
          affiliation2: "Samples collected from altitudes of 2300 to 4000 meters.",
          affiliation3: "",
          affiliation4: "",
          link: "https://en.wikipedia.org/wiki/Balti_people",
        },
        {
          name: "Kashmiri people",
          img: require('@/assets/img/population/Kashmir.png'),
          description:
              "In Kashmir, rice and meat are staple foods, with Noon Chai (Sheer Chai) and Kahweh being popular beverages. Wazwan is a multi-course meal prepared by skilled chefs. Kashmir is also known for its baked goods, including Sheermal, Bagerkhayn (puff pastry), and Tsochwor (hard bread).India-controlled Kashmir, Pakistan-controlled Kashmir and the People's Republic of China administered areas of Aksai Chin, Kashgar Kunlun Mountains.",
          affiliation1: "Pamir Plateau",
          affiliation2: "Samples collected from altitudes of 2300 to 4000 meters.",
          affiliation3: "",
          affiliation4: "",
          link: "https://en.wikipedia.org/wiki/Kashmir",
          link2: "https://pog.fudan.edu.cn/population/population/Kashmiri%20Pandit?id=POP00310",
        }, {
          name: "Wakhi people",
          img: require('@/assets/img/population/Wakhi.png'),
          description: "The Wakhi people, also locally referred to as the Wokhik (وخیک), are an Iranian ethnic group native to Central and South Asia. They are found in Afghanistan, Tajikistan, Pakistan and China—primarily situated in and around Afghanistan's Wakhan Corridor, the northernmost part of Pakistan's Gilgit−Baltistan and Chitral, Tajikistan's Gorno−Badakhshan Autonomous Region and the southwestern areas of China's Xinjiang Uyghur Autonomous Region. The Wakhi people are native speakers of the Wakhi language, an Eastern Iranian language.Northern Pakistan, eastern Tajikistan, eastern Afghanistan, and western Xinjiang in China.",
          affiliation1: "Pamir Plateau",
          affiliation2: "Samples collected from altitudes of 2300 to 4000 meters.",
          affiliation3: "",
          affiliation4: "",
          link: "https://en.wikipedia.org/wiki/Wakhi_people",
        }, {
          name: "Tajik people",
          img: require('@/assets/img/population/Tajik.png'),
          description: "The Tajik people (Persian: تاجیک‎, Tājīk; Tajik: Тоҷик), abbreviated as Tajiks, are divided into two groups: the lowland Tajiks and the highland Tajiks. The lowland Tajiks, who live in Tajikistan, Uzbekistan, and Afghanistan, number about 20 million. They belong to the Indo-European Ferghana brachycephalic type with some Turkic admixture and speak Tajik, a dialect of the Western Iranian branch of the Persian language (with many Turkic loanwords and mutual intelligibility with Persian). They are Sunni Muslims and have traditionally engaged in settled agriculture. The highland Tajiks, found in Afghanistan, Pakistani-administered Kashmir, eastern Tajikistan, and western Xinjiang in China (i.e., the Tajik ethnic group in China), belong to the Mediterranean type of the Caucasoid race. They mainly speak Pamir languages, a branch of Eastern Iranian, and most are Sunni Muslims, with some following Shia Islam, including the Twelver Shia or Ismaili sects. Historically, they have been engaged in highland nomadism and were often referred to as Sartas or Pamiris before the 20th century. Pamir languages and Tajik are not mutually intelligible.The majority of the Tajik ethnic group is located in Central Asia, primarily in Tajikistan, Uzbekistan, and other countries and regions. In China, the Tajik ethnic group mainly resides in the Tashkurgan Tajik Autonomous County in Xinjiang.",
          affiliation1: "Pamir Plateau",
          affiliation2: "Samples collected from altitudes of 2300 to 4000 meters.",
          affiliation3: "",
          affiliation4: "",
          link: "https://en.wikipedia.org/wiki/Tajiks",
          link2: "https://pog.fudan.edu.cn/population/population/Chinese%20Tajiks?id=POP00179",
        },

      ]
    }
  }
}
</script>

<style scoped>
@import "@/scss/blog.css";

.bd-placeholder-img {
  font-size: 1.125rem;
  text-anchor: middle;
  -webkit-user-select: none;
  -moz-user-select: none;
  user-select: none;
}

@media (min-width: 768px) {
  .bd-placeholder-img-lg {
    font-size: 3.5rem;
  }
}

.b-example-divider {
  width: 100%;
  height: 3rem;
  background-color: rgba(0, 0, 0, .1);
  border: solid rgba(0, 0, 0, .15);
  border-width: 1px 0;
  box-shadow: inset 0 .5em 1.5em rgba(0, 0, 0, .1), inset 0 .125em .5em rgba(0, 0, 0, .15);
}

.b-example-vr {
  flex-shrink: 0;
  width: 1.5rem;
  height: 100vh;
}

.bi {
  vertical-align: -.125em;
  fill: currentColor;
}

.nav-scroller {
  position: relative;
  z-index: 2;
  height: 2.75rem;
  overflow-y: hidden;
}

.nav-scroller .nav {
  display: flex;
  flex-wrap: nowrap;
  padding-bottom: 1rem;
  margin-top: -1px;
  overflow-x: auto;
  text-align: center;
  white-space: nowrap;
  -webkit-overflow-scrolling: touch;
}

.btn-bd-primary {
  --bd-violet-bg: #712cf9;
  --bd-violet-rgb: 112.520718, 44.062154, 249.437846;

  --bs-btn-font-weight: 600;
  --bs-btn-color: var(--bs-white);
  --bs-btn-bg: var(--bd-violet-bg);
  --bs-btn-border-color: var(--bd-violet-bg);
  --bs-btn-hover-color: var(--bs-white);
  --bs-btn-hover-bg: #6528e0;
  --bs-btn-hover-border-color: #6528e0;
  --bs-btn-focus-shadow-rgb: var(--bd-violet-rgb);
  --bs-btn-active-color: var(--bs-btn-hover-color);
  --bs-btn-active-bg: #5a23c8;
  --bs-btn-active-border-color: #5a23c8;
}

.bd-mode-toggle {
  z-index: 1500;
}
</style>
