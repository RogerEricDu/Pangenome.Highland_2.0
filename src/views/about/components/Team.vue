<template>
  <div style="max-width: 1200px; padding: 0 ">
    <div>
      <h2>Team</h2>
      <!--      Pangenome.Highland database was designed, created and maintained by Human Population Omics Group (HumPOG) led by Dr. Shuhua Xu.-->
      <div style="display: flex; flex-flow: wrap; text-align: justify;padding: 10px 10px">
        <div class="photo-wrapper" v-for="par in participants" v-bind:key="par.name">
          <div class="photo-box">
            <img :src="par.img" class="image"/>
            <h5 align="center" style="margin: 10px 0;color:#606266;">{{ par.name }}</h5>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Participants',
  data() {
    return {
      participants: [
        // 陆艳 史颖冰 贾舒芳 王宝楠 孔爽 唐霞 刘琪 沈卓阳 李松洋 和耀喜 邓恋 Asif 康龙丽 宿兵 徐书华
        {name: 'Shuhua Xu', img: require("@/assets/img/participants/shuhuaxu.jpg")},
        {name: 'Yan Lu', img: require("@/assets/img/participants/YanLu.jpg")},
        {name: 'Yingbing Shi', img: require("@/assets/img/participants/shiyingbing.jpeg")},
        {name: 'Shufang Jia', img: require("@/assets/img/participants/ShufangJia.jpeg")},
        {name: 'Zhuoyang Shen', img: require("@/assets/img/participants/ZhuoyangShen.jpeg")},
        {name: 'Baonan Wang', img: require("@/assets/img/participants/BaonanWang.jpg")},
        {name: 'Yifei Gao', img: require("@/assets/img/participants/gaoyifei.jpeg")},
        {name: 'Shaokang Shi', img: require("@/assets/img/participants/shishaokang.jpg")},
        {name: 'Shuang Kong', img: require("@/assets/img/participants/ShuangKong.jpeg")},
        {name: 'Xia Tang', img: require("@/assets/img/participants/XiaTang.jpeg")},
        {name: 'Qi Liu', img: require("@/assets/img/participants/QiLiu.jpg")},
        {name: 'Songyang Li', img: require("@/assets/img/participants/SongyangLi.jpeg")},
        {name: 'Yaoxi He', img: require("@/assets/img/participants/YaoxiHe.jpeg")},
        {name: 'Lian Deng', img: require("@/assets/img/participants/LianDeng.jpg")},
        {name: 'Asif Ullah Khan', img: require("@/assets/img/participants/AsifUllahKhan.jpeg")},
        {name: 'Longli Kang', img: require("@/assets/img/participants/LikangLong.jpeg")},
        {name: 'Bing Su', img: require("@/assets/img/participants/BingSu.jpeg")},

        // {name: 'Yuhan Du', img: require("@/assets/img/participants/YuhanDu.jpeg")},
      ]
    }
  }
}

</script>

<style lang="scss" scoped>
.photo-wrapper {
  width: 19%;
  margin-bottom: 30px;
}

.image {
  width: 100%;
  height: 90%;
  border-radius: 5px;

  transition: all 0.2s linear;

  &:hover {
    transform: scale(1.1, 1.1);
    filter: contrast(130%);

  }
}

.photo-box {
  height: 200px;
  width: 150px
}

.card-title {
  margin-left: 8px;
  font-size: 20px;
  color: #5F74A4FF;
}
</style>
