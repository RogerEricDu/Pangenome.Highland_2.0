<template>

  <nav>

    <div>
      <div class="menubar-page"
           style="
           display:flex;
         justify-content:space-between;
         flex-wrap: wrap;"
      >
        <div class=" font-logo
      ">
          Pangenome.Highland
        </div>
        <!-- 菜单栏 -->
        <div class="menu-bar">

            <span v-for="item of menus" :key="item.type"
                  class="menu-item"
                  :class="(activeMenu === item.type | subParentType === item.type) ? 'menu-item-active' : ''"
                  @click="menuClick(item)"
                  @mouseover="menuMouse($event, item, true)"
                  @mouseout="menuMouse($event, item, false)">
                {{ item.name }}
            </span>
        </div>
        <!-- 子菜单列表 -->
        <div :id="item.type+'Submenu'" class="sub-menu" v-for="item of submenus" :key="item.type"
             v-show="showSubMenu && hoverMenu === item.type"
             @mouseover="submenuMouse(item, true)"
             @mouseout="submenuMouse(item, false)">
          <div v-for="subitem of item.children" :key="subitem.type"
               class="sub-menu-item"
               @click="submenuClick(subitem, item)">
            {{ subitem.name }}
          </div>
        </div>
      </div>

    </div>

    <!--    <div class="nav-container">-->
    <!--      <div class="font-logo">-->
    <!--        Pangenome.Highland-->
    <!--      </div>-->
    <!--      <ul v-if="!foldNavLink" class="nav-items">-->
    <!--        <li class="nav-item">-->
    <!--          <router-link to="/home">-->
    <!--            Home-->
    <!--          </router-link>-->
    <!--        </li>-->
    <!--        <li class="nav-item">-->
    <!--          <el-dropdown>-->
    <!--            <span style="font-size:16px">-->
    <!--              Search-->
    <!--              <i class="el-icon-arrow-down el-icon&#45;&#45;right"/>-->
    <!--            </span>-->
    <!--            <el-dropdown-menu slot="dropdown" class="dropdownMenu">-->
    <!--              <el-dropdown-item>-->
    <!--                <router-link active-class="sub-router-link-active" to="/contigs">-->
    <!--                  <div class="dropdown-title">Contigs</div>-->
    <!--                  Contigs Contigs Contigs-->
    <!--                </router-link>-->
    <!--              </el-dropdown-item>-->
    <!--              <el-dropdown-item>-->
    <!--                <router-link active-class="sub-router-link-active" to="/genes">-->
    <!--                  <div class="dropdown-title">Genes</div>-->
    <!--                  Genes Genes Genes-->
    <!--                </router-link>-->
    <!--              </el-dropdown-item>-->
    <!--              <el-dropdown-item>-->
    <!--                <router-link active-class="sub-router-link-active" to="/svs">-->
    <!--                  <div class="dropdown-title">SVs</div>-->
    <!--                  SVs SVs SVs-->
    <!--                </router-link>-->
    <!--              </el-dropdown-item>-->
    <!--              <el-dropdown-item>-->
    <!--                <router-link active-class="sub-router-link-active" to="/snps">-->
    <!--                  <div class="dropdown-title">SNPs</div>-->
    <!--                  SNPs SNPs SNPs-->
    <!--                </router-link>-->
    <!--              </el-dropdown-item>-->
    <!--            </el-dropdown-menu>-->
    <!--          </el-dropdown>-->
    <!--        </li>-->
    <!--        <li class="nav-item">-->
    <!--          <el-dropdown>-->
    <!--            <span style="font-size:16px;">-->
    <!--              Tools-->
    <!--              <i class="el-icon-arrow-down el-icon&#45;&#45;right"/>-->
    <!--            </span>-->
    <!--            <el-dropdown-menu slot="dropdown" class="dropdownMenu">-->
    <!--              <el-dropdown-item>-->
    <!--                <router-link active-class="sub-router-link-active" to="/blast">-->
    <!--                  <div class="dropdown-title">Blast</div>-->
    <!--                  Blast Blast Blast-->
    <!--                </router-link>-->
    <!--              </el-dropdown-item>-->
    <!--              <el-dropdown-item>-->
    <!--                <router-link active-class="sub-router-link-active" to="/browse">-->
    <!--                  <div class="dropdown-title">Browser</div>-->
    <!--                  Browser Browser Browser-->
    <!--                </router-link>-->
    <!--              </el-dropdown-item>-->
    <!--              <el-dropdown-item>-->
    <!--                <router-link active-class="sub-router-link-active" to="/graph">-->
    <!--                  <div class="dropdown-title">panGraph</div>-->
    <!--                  panGraph panGraph panGraph-->
    <!--                </router-link>-->
    <!--              </el-dropdown-item>-->
    <!--            </el-dropdown-menu>-->
    <!--          </el-dropdown>-->
    <!--        </li>-->
    <!--        <li class="nav-item">-->
    <!--          &lt;!&ndash;          size="large"&ndash;&gt;-->
    <!--          <el-dropdown @command="handleCommand">-->
    <!--            <span style="font-size:16px">-->
    <!--              Annotation-->
    <!--              <i class="el-icon-arrow-down el-icon&#45;&#45;right"/>-->
    <!--            </span>-->
    <!--            <el-dropdown-menu slot="dropdown" class="dropdownMenu">-->
    <!--              <el-dropdown-item icon="el-icon-d-arrow-right" command="kegg">-->
    <!--                <a style="font-size: 15px;">KEGG</a>-->
    <!--                &lt;!&ndash;                <router-link active-class="sub-router-link-active" to="/kegg">&ndash;&gt;-->
    <!--                &lt;!&ndash;                  <div class="dropdown-title">KEGG</div>&ndash;&gt;-->
    <!--                &lt;!&ndash;                  KEGG KEGG KEGG&ndash;&gt;-->
    <!--                &lt;!&ndash;                </router-link>&ndash;&gt;-->
    <!--              </el-dropdown-item>-->
    <!--              <el-dropdown-item icon="el-icon-d-arrow-right" command="go" divided>-->
    <!--                <a style="font-size: 15px;">GO</a>-->

    <!--                &lt;!&ndash;                <router-link active-class="sub-router-link-active" to="/go">&ndash;&gt;-->
    <!--                &lt;!&ndash;                  <div class="dropdown-title">GO</div>&ndash;&gt;-->
    <!--                &lt;!&ndash;                  GO GO GO&ndash;&gt;-->
    <!--                &lt;!&ndash;                </router-link>&ndash;&gt;-->
    <!--              </el-dropdown-item>-->
    <!--            </el-dropdown-menu>-->
    <!--          </el-dropdown>-->
    <!--        </li>-->

    <!--        <li class="nav-item">-->
    <!--          <router-link to="/population">-->
    <!--            Populations-->
    <!--          </router-link>-->
    <!--        </li>-->
    <!--        <li class="nav-item">-->
    <!--          <router-link to="/statistics">-->
    <!--            Statistics-->
    <!--          </router-link>-->
    <!--        </li>-->
    <!--        <li class="nav-item">-->
    <!--          <router-link to="/userGuide">-->
    <!--            User Guide-->
    <!--          </router-link>-->
    <!--        </li>-->
    <!--        <li class="nav-item">-->
    <!--          <router-link to="/data">-->
    <!--            Resources-->
    <!--          </router-link>-->
    <!--        </li>-->

    <!--        <li class="nav-item">-->
    <!--          <router-link to="/about">-->
    <!--            About-->
    <!--          </router-link>-->
    <!--        </li>-->
    <!--      </ul>-->
    <!--      <el-dropdown v-else>-->
    <!--        <el-button>-->
    <!--          Menu<i class="el-icon-arrow-down el-icon&#45;&#45;right"/>-->
    <!--        </el-button>-->
    <!--        <el-dropdown-menu slot="dropdown">-->
    <!--          <el-dropdown-item>-->
    <!--            <el-link :underline="false" href="#/">-->
    <!--              Home-->
    <!--            </el-link>-->
    <!--          </el-dropdown-item>-->
    <!--          <el-dropdown-item style="font-size:12px" disabled>Search</el-dropdown-item>-->
    <!--          <el-dropdown-item>-->
    <!--            <el-link :underline="false" href="#/contigs">-->
    <!--              <span style="margin-left:15px">Contigs</span>-->
    <!--            </el-link>-->
    <!--          </el-dropdown-item>-->
    <!--          <el-dropdown-item>-->
    <!--            <el-link :underline="false" href="#/genes">-->
    <!--              <span style="margin-left:15px">Genes</span>-->
    <!--            </el-link>-->
    <!--          </el-dropdown-item>-->
    <!--          <el-dropdown-item>-->
    <!--            <el-link :underline="false" href="#/svs">-->
    <!--              <span style="margin-left:15px">SVs</span>-->
    <!--            </el-link>-->
    <!--          </el-dropdown-item>-->
    <!--          <el-dropdown-item>-->
    <!--            <el-link :underline="false" href="#/snps">-->
    <!--              <span style="margin-left:15px">SNPs</span>-->
    <!--            </el-link>-->
    <!--          </el-dropdown-item>-->
    <!--          <el-dropdown-item style="font-size:12px" disabled>Tools</el-dropdown-item>-->
    <!--          <el-dropdown-item>-->
    <!--            <el-link :underline="false" href="#/blast">-->
    <!--              <span style="margin-left:15px">Blast</span>-->
    <!--            </el-link>-->
    <!--          </el-dropdown-item>-->
    <!--          <el-dropdown-item>-->
    <!--            <el-link :underline="false" href="#/browse">-->
    <!--              <span style="margin-left:15px">Browser</span>-->
    <!--            </el-link>-->
    <!--          </el-dropdown-item>-->
    <!--          <el-dropdown-item>-->
    <!--            <el-link :underline="false" href="#/graph">-->
    <!--              <span style="margin-left:15px">panGraph</span>-->
    <!--            </el-link>-->
    <!--          </el-dropdown-item>-->
    <!--          <el-dropdown-item style="font-size:12px" disabled>Annotation</el-dropdown-item>-->
    <!--          <el-dropdown-item>-->
    <!--            <el-link :underline="false" href="#/kegg">-->
    <!--              <span style="margin-left:15px">KEGG</span>-->
    <!--            </el-link>-->
    <!--          </el-dropdown-item>-->
    <!--          <el-dropdown-item>-->
    <!--            <el-link :underline="false" href="#/go">-->
    <!--              <span style="margin-left:15px">GO</span>-->
    <!--            </el-link>-->
    <!--          </el-dropdown-item>-->
    <!--          <el-dropdown-item>-->
    <!--            <el-link :underline="false" href="#/population">-->
    <!--              Populations-->
    <!--            </el-link>-->
    <!--          </el-dropdown-item>-->
    <!--          <el-dropdown-item>-->
    <!--            <el-link :underline="false" href="#/statistics">-->
    <!--              Statistics-->
    <!--            </el-link>-->
    <!--          </el-dropdown-item>-->
    <!--          <el-dropdown-item>-->
    <!--            <el-link :underline="false" href="#/userGuide">-->
    <!--              User Guide-->
    <!--            </el-link>-->
    <!--          </el-dropdown-item>-->
    <!--          <el-dropdown-item>-->
    <!--            <el-link :underline="false" href="#/data">-->
    <!--              Resources-->
    <!--            </el-link>-->
    <!--          </el-dropdown-item>-->
    <!--          <el-dropdown-item>-->
    <!--            <el-link :underline="false" href="#/about">-->
    <!--              About-->
    <!--            </el-link>-->
    <!--          </el-dropdown-item>-->
    <!--        </el-dropdown-menu>-->
    <!--      </el-dropdown>-->
    <!--    </div>-->
  </nav>
</template>

<script>
export default {
  name: 'PggNavbar',
  data() {
    return {
      // 菜单配置
      menus: [
        {
          name: 'Home',
          type: 'first'
        },

        {
          name: 'Search',
          type: 'snps',
          children: [
              {
            name: 'SNV',
            type: 'snps'
          },
            {
            name: 'Gene',
            type: 'genes'
          }, {
            name: 'SV',
            type: 'svs'
          }, {
            name: 'Contig',
            type: 'contigs'
          }]
        },
        {
          name: 'Annotation',
          type: 'annotation',
          children: [{
            name: 'Overview',
            type: 'annotation'
          }, {
            name: 'KEGG',
            type: 'kegg'
          }, {
            name: 'GO',
            type: 'go'
          }]
        },
        {
          name: 'Tools',
          type: 'browse',
          children: [{
            name: 'Browser',
            type: 'browse'
          }, {
            name: 'Blast',
            type: 'blast'
          }, {
            name: 'Graph',
            type: 'graph'
          }]
        },
        {
          name: 'Data',
          type: 'data'
        },
        {
          name: 'Population',
          type: 'population'
        }, {
          name: 'About',
          type: 'about'
          // },{
          //   name: 'Update',
          //   type: 'update'
        }, {
          name: 'User Guide',
          type: 'userGuide'
        }, {
          name: 'Statistics',
          type: 'statistics'
        }
      ],
      // 子菜单列表
      submenus: [],
      // 激活菜单
      activeMenu: 'first',
      // hover 菜单
      hoverMenu: 'first',
      // 显示子菜单
      showSubMenu: false,
      // 子菜单的父菜单index
      subParentType: '',


      foldNavLink: false
    }
  },
  mounted() {
    this.foldNavLink = window.innerWidth < 750
    window.addEventListener('resize', () => {
      if (!this.timer) { // 使用节流机制，降低函数被触发的频率
        this.timer = true
        const that = this
        setTimeout(function () {
          that.foldNavLink = window.innerWidth < 750
          that.timer = false
        }, 400)
      }
    })
  },
  created() {// DOM渲染之前
    // 有下拉框的菜单
    for (let i = 0, len = this.menus.length; i < len; i++) {
      let item = this.menus[i];
      if (item.children) {
        // 用于鼠标over子菜单时，父菜单active效果
        item.parentType = item.type;
        this.submenus.push(item);
      }
    }
    // 获取路径
    let split = window.location.href.split('/#/');
    let pageType = split[1] ? split[1] : '';
    // active 菜单设置
    for (let i = 0, len = this.menus.length; i < len; i++) {
      let menu = this.menus[i];
      if (menu.children) {
        for (let j = 0, l = menu.children.length; j < l; j++) {
          let submenu = menu.children[j];
          if (pageType === submenu.type) {
            this.activeMenu = menu.type;
            break;
          }
        }
      } else if (pageType === menu.type) {
        this.activeMenu = pageType;
        break;
      }
    }
  },


  methods: {
    // 父菜单 over 和 out
    menuMouse(e, item, show) {
      // 子菜单显示
      this.showSubMenu = show;
      // hover 显示
      this.hoverMenu = item.type;
      // 子菜单显示 left
      if (item.children) {
        let offsetLeft = e.target.offsetLeft;
        document.getElementById(item.type + 'Submenu').style.left = offsetLeft + 'px';
      }
    },
    // 父菜单 click
    menuClick(item) {
      // 当前 menu
      this.activeMenu = item.type;
      // 路由跳转
      if (!item.children) {
        this.$router.push({path: item.type === 'first' ? '/' : `/${item.type}`});
      }
    },
    // 子菜单 over 和 out
    submenuMouse(subitem, show) {
      this.showSubMenu = show;
      this.hoverMenu = subitem.type;
      this.subParentType = show ? subitem.parentType : '';

    },
    // 子菜单 click
    submenuClick(subitem, item) {
      // 父 active 设置
      this.activeMenu = item.type;
      // 路由跳转
      this.$router.push({path: `/${subitem.type}`});
    },

    navigate(path) {
      path === this.$route.path ? '' : this.$router.push(path)
    },
    handleCommand(command) {
      this.$router.push({
        path: `/` + command,

      })
      // this.$message('click on item ' + command);
    }
  }
}
</script>
<!--scoped-->
<style lang="scss" scoped>
//.menubar-page {
//position: fixed;
//width: 100%;
//z-index: 2999;
//left: 0;
//top: 0;
//position: absolute;
//top: 0;
//left: 0;
//right: 0;
//bottom: 0;
//background: #ccc;
//  height: 64px;

//}

.menu-bar {
  display:inline;
  width: 80%;
  text-align: center;
  background: #20386e;
  height: 55px;

  .menu-item {
    display: inline-block;
    width: 100px;
    height: 45px;
    line-height: 45px;
    cursor: pointer;
    color: white;
    user-select: none;
    //padding-top: 5px;
    margin-top: 5px;
    &:hover {
      //background: #629cf6
      background: #fff;
      color: #20386e;
    }
  }

  .menu-item-active {
    background: #fff;
    color: #20386e;
  }
}

// 拉框菜单
.sub-menu {
  position: absolute;
  display: inline-block;
  width: 100px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  cursor: pointer;
  user-select: none;
  text-align: center;
  z-index: 1000;
  background: white;
  color: #20386e;
}

.sub-menu-item {
  height: 45px;
  line-height: 45px;

  &:hover {
    //color: $subColor;
    background: rgb(231, 242, 255);
  }
}


// 导航栏布局
//nav {
//  position: fixed;
//  width: 100%;
//  z-index: 2999;
//  left: 0;
//  top: 0;
//  background-color: #20386e;
//  //background-color: #fff;
//  height: 56px;
//  //box-shadow: 0 0 1rem rgb(0 0 0 / 15%) !important;
//
//  .nav-container {
//    display: flex; /*Flex布局*/
//    display: -webkit-flex; /* Safari */
//    align-items: center; /*指定垂直居中*/
//    justify-content: space-between;
//    padding: 0 20px;
//  }
//}

// logo样式
.font-logo {
  background: #20386e;
  width: 20%;
  font-size: 1.2rem;
  font-weight: 550;
  line-height: 55px;
  //color: #e83e8c;
  color: #f6870f;
  padding-left: 20px;
  height: 55px;
}

// 导航栏dropdown的样式
//.el-dropdown {
//  vertical-align: top;
//  //color: #ffffff;
//
//}

//.el-dropdown-menu {
//  //background-color: #c5c7cb;
//  a {
//    color: #4e7ee8;
//  }
//}

//.dropdown-title {
//  font-weight: 550;
//  font-size: 16px;
//  line-height: 28px;
//}

//.el-dropdown + .el-dropdown {
//  margin-left: 15px;
//
//}

// 导航栏各元素的样式
//.nav-items {
//  text-align: left;
//  -webkit-margin-before: 0em;
//  margin-block-start: 0em;
//  -webkit-margin-after: 0em;
//  margin-block-end: 0em;
//  padding-inline-start: 0px;
//
//  .nav-item {
//    height: 100%;
//    margin: 0;
//    position: relative;
//    cursor: pointer;
//    display: inline-block;
//    text-align: justify;
//    line-height: 54.6px;
//    padding: 0;
//    margin: 0;
//    margin-left: 1.3rem;
//    font-size: 16px;
//
//    > a {
//      line-height: 50px;
//    }
//  }
//
//  .el-link {
//    font-size: 16px;
//    //color: #ffffff;
//  }
//
//}

//a {
//  text-decoration: none;
//  color: #606266;
//  //color: #ffffff;
//
//}

//.router-link-active {
//  color: #f6870f;
//  border-bottom: 2px solid #f6870f;
//}

//.sub-router-link-active {
//  color: #f6870f;
//}

//.el-dropdown-link {
//  cursor: pointer;
//  color: #409EFF;
//}
//.el-popper.dropdownMenu {
//  //background-color: #cbdbfc; // 背景颜色
//  //border: 1px solid #6bb5f1;
//
//  //.el-dropdown-menu__item { // 下拉菜单文字颜色
//  //  color: #fff !important;
//  //  //  没用啊
//  //}
//
//  span {
//    text-decoration: none;
//    //color: #606266;
//    color: #ffffff;
//
//  }
//
//  //.popper__arrow::after {
//  //不知道是啥
//  //border-bottom-color: #f6870f !important;
//  //border-top-color: #f6870f !important;
//  //}
//
//  //.el-dropdown-menu__item:not(.is-disabled):hover {
//  //  background: #f6870f !important;
//  //下拉框鼠标浮动时候的背景颜色
//  //}
//}
</style>
