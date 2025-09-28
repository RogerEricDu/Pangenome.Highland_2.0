<template>
  <nav class="navbar navbar-dark my-bg-dark">
    <!--    <div style="display: block;padding: 0 500px 0;">-->
    <div style="margin-left: 100px ">
      <div style="display:flex;width: 30%;align-items: center;">
        <img style="width: 100px;height: 25px;margin-right: 25px;" @click="docs" src="@/assets/img/logo.jpg"
             alt="HAPG-logo"/>
        <img style="width: 40px;height: 40px;margin-right: 5px;" src="@/assets/img/hapg_logo.png"
             alt="HumPOG-logo"/>
        <a class="navbar-brand brand-small" style="padding: 0;">
          <p style="margin:0;line-height:1.2rem;font-size: 1.75rem;font-weight: 600;color: rgb(231, 229, 214);">
            Pangenome.Highland</p>
        </a>
      </div>

      <!--      先把搜索栏注释掉-->

    </div>

    <div style="display: flex;padding: 30px 50px 0; position: relative" class="nav-links">
      <!--      <router-link active-class="nav-link-active" to="/home">Home</router-link>-->
      <!--      <p style="color:#E7E5D6; "> | </p>-->
      <!--      <router-link active-class="nav-link-active" to="/search">Search</router-link>-->
      <!--      <p style="color:#E7E5D6; "> | </p>-->
      <!--      <router-link active-class="nav-link-active" to="/genes">Genes</router-link>-->
      <!--      <p style="color:#E7E5D6; "> | </p>-->
      <!--      &lt;!&ndash;      <a class="visualization" @click="jumpToHtmlPage">Browser</a>&ndash;&gt;-->
      <!--      &lt;!&ndash;      <p style="color:#E7E5D6; "> | </p>&ndash;&gt;-->
      <!--      <router-link active-class="nav-link-active" to="/browse">Browser</router-link>-->
      <!--      <p style="color:#E7E5D6; "> | </p>-->
      <!--      &lt;!&ndash;      <router-link active-class="nav-link-active" to="/graph">Graph</router-link>&ndash;&gt;-->
      <!--      &lt;!&ndash;      <p style="color:#E7E5D6; "> | </p>&ndash;&gt;-->
      <!--      <router-link active-class="nav-link-active" to="/annotation">Annotation</router-link>-->
      <!--      <p style="color:#E7E5D6; "> | </p>-->
      <!--      <router-link active-class="nav-link-active" to="/statistics">Statistics</router-link>-->
      <!--      <p style="color:#E7E5D6; "> | </p>-->
      <!--      <router-link active-class="nav-link-active" to="/userGuide">User Guide</router-link>-->
      <!--      <p style="color:#E7E5D6; "> | </p>-->
      <!--      <router-link active-class="nav-link-active" to="/data">Resources</router-link>-->

      <!--      <p style="color:#E7E5D6; "> | </p>-->
      <!--      <router-link active-class="nav-link-active" to="/about">About</router-link>-->

      <el-menu
          class="el-menu-demo"
          mode="horizontal"
          @select="handleSelect"
          background-color="#20386e"
          text-color="#E7E5D6"
          active-text-color="#F09B40"
          router="ture"
      >
        <el-menu-item index="home">Home</el-menu-item>
        <!--        <p style="color:#E7E5D6; "> | </p>-->

        <!--        <el-menu-item index="search">Search</el-menu-item>-->
        <!--        <el-menu-item index="genes">Genes</el-menu-item>-->
        <!--        <el-menu-item index="blast">Blast</el-menu-item>-->
        <!--        <el-menu-item index="browse">Browser</el-menu-item>-->

        <el-submenu index="4">
          <template slot="title">Search</template>
          <el-menu-item index="contigs">Contig</el-menu-item>
          <el-menu-item index="genes">Gene</el-menu-item>
          <!--          <el-submenu index="2-4">-->
          <!--            <template slot="title">选项4</template>-->
          <!--            <el-menu-item index="2-4-1">选项1</el-menu-item>-->
          <!--            <el-menu-item index="2-4-2">选项2</el-menu-item>-->
          <!--            <el-menu-item index="2-4-3">选项3</el-menu-item>-->
          <!--          </el-submenu>-->
        </el-submenu>

        <el-submenu index="5">
          <template slot="title">Annotation</template>
          <el-menu-item index="annotation">Annotation</el-menu-item>
          <el-menu-item index="kegg">KEGG</el-menu-item>
          <el-menu-item index="go">GO</el-menu-item>
          <!--          <el-submenu index="2-4">-->
          <!--            <template slot="title">选项4</template>-->
          <!--            <el-menu-item index="2-4-1">选项1</el-menu-item>-->
          <!--            <el-menu-item index="2-4-2">选项2</el-menu-item>-->
          <!--            <el-menu-item index="2-4-3">选项3</el-menu-item>-->
          <!--          </el-submenu>-->
        </el-submenu>

        <el-submenu index="6">
          <template slot="title">Tools</template>
          <el-menu-item index="blast">Blast</el-menu-item>
          <el-menu-item index="browse">Browser</el-menu-item>
          <el-menu-item index="graph">Graph</el-menu-item>
          <!--          <el-submenu index="2-4">-->
          <!--            <template slot="title">选项4</template>-->
          <!--            <el-menu-item index="2-4-1">选项1</el-menu-item>-->
          <!--            <el-menu-item index="2-4-2">选项2</el-menu-item>-->
          <!--            <el-menu-item index="2-4-3">选项3</el-menu-item>-->
          <!--          </el-submenu>-->
        </el-submenu>

        <el-menu-item index="statistics">Statistics</el-menu-item>
        <el-menu-item index="population">Population</el-menu-item>

        <el-menu-item index="data">Resources</el-menu-item>
        <el-menu-item index="userGuide">User Guide</el-menu-item>

        <el-menu-item index="about">About</el-menu-item>
      </el-menu>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'GroupNav',
  data() {
    return {
      activeIndex: 'home',
      // activeIndex2: '1'
    };
  },
  methods: {
    jumpToHtmlPage() {
      window.location.href = 'Browser.html'
    },
    handleSelect(key, keyPath) {
      console.log(key, keyPath);
    },
    docs() {
      // console.log("转到课题组网站");
      window.location.href = 'https://pog.fudan.edu.cn';

      // window.open = ('https://pog.fudan.edu.cn','_blank');


    },
  },

}
</script>


<style lang="scss" scoped>
.highlight {
  color: #20386e;
  //background-color: #f8f9fa;

}

//248,249,250
.nav-links {
  flex-flow: row wrap;

  > a {
    margin-left: 0.5rem;
    margin-right: 0.5rem;
    text-decoration: none;
    font-size: 1.15rem;
    font-weight: 500;
    color: #E7E5D6;
  }

  > a:hover {
    color: #A94708;

  }
}

.visualization {
  > a {
    margin-left: 0.5rem;
    margin-right: 0.5rem;
    text-decoration: none;
    font-size: 1.15rem;
    font-weight: 500;
    color: #E7E5D6;
  }

  > a:hover {
    color: #A94708;

  }
}

//a {
//  margin-left: 0.5rem;
//  margin-right: 0.5rem;
//  text-decoration: none;
//  font-size: 1.15rem;
//  font-weight: 500;
//  color: #E7E5D6;
//}
//
// a:hover {
//  color: #A94708;
//
//}
.nav-link-active {
  color: #F09B40 !important;
  border-bottom: 3px solid #F09B40;

}

.el-menu.el-menu--horizontal {
  border-bottom: solid 0px #20386e !important;
}

.el-menu-item {
  margin: 0;
  padding: 0 8px !important;
  font-size: 16px !important;
}

.el-menu--horizontal > .el-menu-item {
  float: left;
  height: 40px !important;
  line-height: 40px !important;
  margin: 0;
  border-bottom: 2px solid transparent;
  color: #909399;
  font-size: 1.10rem !important;
  font-weight: 500 !important;
}

//.el-menu--horizontal>.el-menu-item::after {
//  display: inline-block;
//  content: '';
//  width: 2px;
//  height: 13px;
//  margin-right: 7px;
//  margin-left: 7px;
//  border-radius: 0px;
//  //background-color: var(--subtext-color);
//  background-color: #f8f9fa;
//}


.el-menu--horizontal > .el-submenu .el-submenu__title {
  height: 40px !important;
  line-height: 40px !important;
  margin: 0;
  border-bottom: 2px solid transparent;
  color: #909399;
  padding: 0 5px !important;
  font-size: 1.10rem !important;
  font-weight: 500 !important;
}


.brand-small {
  font-size: 1rem;
  font-weight: 550;
}

.my-bg-dark {
  background-color: #20386e !important;
}
</style>
