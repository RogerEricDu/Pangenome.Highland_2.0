<template>
  <div>

    <div class="wrapper" style="width: 90%">

      <!--      :style="{'height':index===0?'auto':'500px'}"-->
      <div class="section" style="height:auto;width:100%" :key="0">
        <!--        text-align:center;-->
        <div style="width:100%;height:100%;font-size:30px;color:#141415;">
          <div style="max-width:1500px; background-color: rgba(108,186,241,0.15);padding: 20px;margin-left: 21%">
            <h2>A Pangenome Analysis Pipeline for Human Genomes</h2>

<!--            <div class="littleTitle" style="margin-bottom: 10px">-->
<!--              A Pangenome Analysis Pipeline for Human Genomes-->
<!--            </div>-->
            <img data-aos="fade-right" src="@/assets/img/userGuide/Pipeline.png"
                 style="width:80%;margin-top: 10px">
          </div>
        </div>
      </div>
      <div class="section" style="height:auto;width:100%" :key="1">
        <div style="width:100%;height:100%;font-size:30px;color:#141415;">
<!--        <div style="width:100%;height:100%;font-size:30px;font-weight:bold;color:#2b4275;">-->
          <!--          <div style="max-width:58%; margin: 0 auto;background-color: rgba(108,186,241,0.15);padding: 20px">-->
          <div style="max-width:1500px; background-color: rgba(108,186,241,0.15);padding: 20px;margin-left: 21%">

            <Search/>
          </div>
        </div>
      </div>
      <div class="section" style="height:auto;width:100%" :key="2">
        <div style="width:100%;height:100%;font-size:30px;color:#141415;">
          <div style="max-width:1500px; background-color: rgba(108,186,241,0.15);padding: 20px;margin-left: 21%">
            <Jbrowse/>
          </div>
        </div>
      </div>
      <div class="section" style="height:auto;width:100%" :key="2">
        <div style="width:100%;height:100%;font-size:30px;color:#141415;">
          <div style="max-width:1500px; background-color: rgba(108,186,241,0.15);padding: 20px;margin-left: 21%">
            <Graph/>
          </div>
        </div>
      </div>

<!--      <div class="section" style="height:auto;width:100%" :key="2">-->
<!--        <div style="width:100%;height:100%;font-size:30px;font-weight:bold;color:#fff;">-->
<!--          <div style="max-width:1500px; background-color: rgba(108,186,241,0.15);padding: 20px;margin-left: 21%">-->
<!--            <IASF/>-->
<!--          </div>-->
<!--        </div>-->
<!--      </div>-->
      <!--      <div class="section" style="height:auto;width:100%" v-for="(item, index) in list" :key="index"-->

      <!--      >-->
      <!--        <div style="width:100%;height:100%;font-size:30px;text-align:center;font-weight:bold;color:#fff;"-->
      <!--             :style="{'background':item.backgroundcolor}">-->
      <!--          {{ item.name }}-->
      <!--          &lt;!&ndash;                  <gene-detail/>&ndash;&gt;-->

      <!--        </div>-->
      <!--      </div>-->

    </div>

    <div id="nac"
         style="max-width:1500px; background-color: rgba(108,186,241,0.15);padding: 20px;margin-left: 21%">

    </div>

    <nav style="position:fixed;left:8%;top:20%;">
      <div style="margin-left:20px;font-size:20px">
        Contents
      </div>
      <el-tabs @tab-click="handleClick" v-model="activeName" :tab-position="tabPosition" style="height: 200px;">

        <el-tab-pane :name="'tab'+index"
                     :class="index===0?'current':''"
                     v-for="(item, index) in list"
                     :key="index"
                     :label="item.name"></el-tab-pane>
      </el-tabs>
    </nav>

  </div>

</template>
<script>

import Jbrowse from "@/views/userGuide/components/Jbrowse";
import Graph from "@/views/userGuide/components/Graph";
import Search from "@/views/userGuide/components/Search";

export default {
  components: {
    Jbrowse, Graph, Search
  },
  data() {
    return {
      activeName: 'tab0',
      tabPosition: 'right',
      scroll: '',
      list: [{
        name: "PIPELINE",
        backgroundcolor: "#90B2A3"
      }, {
        name: "SEARCH",
        backgroundcolor: "#A593B2"
      }, {
        // name: "KEGG Enrichment Bar Chart",
        name: "BROWSER",
        backgroundcolor: "#A7B293"
      }, {
        // name: "Pathway Enrichment Bubble Chart",
        name: "GRAPH",
        backgroundcolor: "#0F2798"
      },
      //   {
      //   // name: "Inferred Adaptive Sequence Frequency",
      //   name: "Inferred Adaptive SF",
      //   backgroundcolor: "#0A464D"
      // }
      ],
      navList: [1, 2, 3, 4]
    }
  },
  methods: {
    //这里传入的tab相当于item
    handleClick(tab, event) {
      console.log(tab.index)
      this.jump(tab.index)
    },
    dataScroll: function () {
      this.scroll = document.documentElement.scrollTop || document.body.scrollTop;
    },
    jump(index) {
      let jump = document.getElementsByClassName('section');
      // 获取需要滚动的距离
      let total = jump[index].offsetTop;
      // Chrome
      document.body.scrollTop = total;
      // Firefox
      document.documentElement.scrollTop = total;
      // Safari
      window.pageYOffset = total;
      // $('html, body').animate({
      // 'scrollTop': total
      // }, 400);
    },
    // 用循环的方式将每个标题离顶部的距离与滚动条当前位置对比来确定哪个标题需要变为高亮
    loadScroll: function () {
      var self = this;
      var sections = document.getElementsByClassName('section');
      for (var i = sections.length - 1; i >= 0; i--) {
        if (self.scroll >= sections[i].offsetTop - 100) {
          //我在上面规定了每个el-tab-pane标签的name属性值为tab+该标签的index值
          self.activeName = 'tab' + i
          break;
        }
      }
    }
  },
  watch: {
    //监听scroll变量，只要滚动条位置变化就会执行方法loadScroll
    scroll: function () {

      this.loadScroll()
    }
  },
  mounted() {
    // scroll代表滚动条距离页面顶部距离
    window.addEventListener('scroll', this.dataScroll);
  }
}
</script>
<style lang="scss" scoped>
* {
  padding: 0;
  margin: 0;
}

.nav1 {
  display: block;
  width: 120px;
  height: 40px;
  text-align: left;
  line-height: 40px;
  color: #fff;
  /* background: #eee; */
  margin: 10px 0;
  cursor: pointer;
  padding-left: 18px;

  &:hover {
    color: #0177ff;
  }
}

.current {
  color: #0578fc !important;
  cursor: pointer;
}

nav {
  // border-left: 1px solid #eee;
  a {
    border-left: 3px solid #0177ff;
  }
}
.el-tabs__header.is-right {
  margin-right: 100px !important;
}
</style>

