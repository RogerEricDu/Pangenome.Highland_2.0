<template>
  <div id="app">
    <!--    <GroupNav/>-->
    <!--        <PggNavbar/>-->
    <morgan-nav/>
    <!--    <nav class="navbar navbar-light bg-light second-nav" style="justify-content: center;padding: 0;background-color: rgba(35,89,66,0.15) !important;">-->

    <!--         浅灰色附导航栏 ，搭配黄色的字-->
    <!--    <nav class="navbar navbar-light bg-light second-nav" style="justify-content: center;padding: 0;">-->

    <!--      <div class="background" :style="background">-->
    <!--        <div style="height:100px;display: flex;align-items: center;">-->
    <!--          &lt;!&ndash;          <a style="display:block;font-size:2rem;font-weight: 550;color:#235942;">&ndash;&gt;-->
    <!--          <a style="font-size:2rem;font-weight: 550;color:#f8f9fa;padding: 0 50px 50px ;">-->
    <!--            H<span style="color: #2b4275;">igh-</span>A<span style="color: #2b4275;">ltitude  </span> A<span style="color: #2b4275;">daptation  </span>-->
    <!--            &lt;!&ndash;            class="highlight">C</span>onsortium (Phase I)&ndash;&gt;-->
    <!--            &lt;!&ndash;              High-altitude adaptation&ndash;&gt;-->
    <!--          </a>-->

    <!--        </div>-->
    <!--      </div>-->


    <!--        页面跳转的逻辑上移，不在副导航栏展示了-->
    <!--        <div style="display: flex; " class="nav-links">-->
    <!--          <router-link active-class="nav-link-active" to="/home">Home</router-link>-->
    <!--          <p style="color:#606266; "> | </p>-->
    <!--          <router-link active-class="nav-link-active" to="/species">Species</router-link>-->
    <!--          <p style="color:#606266; "> | </p>-->
    <!--          <router-link active-class="nav-link-active" to="/statistics">Statistics</router-link>-->
    <!--          <p style="color:#606266; "> | </p>-->
    <!--          <router-link active-class="nav-link-active" to="/userGuide">User Guide</router-link>-->
    <!--          <p style="color:#606266; "> | </p>-->
    <!--          <router-link active-class="nav-link-active" to="/participants">Participants</router-link>-->
    <!--          <p style="color:#606266; "> | </p>-->
    <!--          <router-link active-class="nav-link-active" to="/update">Update</router-link>-->
    <!--          <p style="color:#606266; "> | </p>-->
    <!--          <router-link active-class="nav-link-active" to="/about">About</router-link>-->
    <!--        </div>-->
    <!--              <div style="width:1200px;padding: 0 10px; ">-->
    <!--        <div style="height:50px;display: flex;align-items: center;">-->

    <!--&lt;!&ndash;          黄色的字，搭配浅灰色附导航栏&ndash;&gt;-->
    <!--          <a style="display:block;font-size:2rem;font-weight: 550; color: #da8c37;">-->
    <!--&lt;!&ndash;            <a style="display:block;font-size:2rem;font-weight: 550;color: #A94708;">&ndash;&gt;-->

    <!--            H<span class= "highlight">igh-</span>A<span class= "highlight">ltitude  </span> A<span class= "highlight">daptation  </span>-->
    <!--            &lt;!&ndash;            class="highlight">C</span>onsortium (Phase I)&ndash;&gt;-->
    <!--            &lt;!&ndash;              High-altitude adaptation&ndash;&gt;-->
    <!--          </a>-->

    <!--        </div>-->
    <!--      </div>-->
    <!--    </nav>-->
    <!--    <div style="margin-top: 40px;">-->
    <div>
      <router-view style="min-height:500px;"/>
    </div>
    <GroupFooter/>
  </div>
</template>

<script>
import GroupNav from "./common/GroupNav.vue";
import GroupFooter from "./common/GroupFooter.vue";
import PggNavbar from "./common/PggNavbar.vue";
import MorganNav from "./common/MorganNav.vue";

export default {
  name: 'App',
  components: {
    MorganNav,
    GroupNav,
    PggNavbar,
    GroupFooter
  },
  data() {
    return {
      background: {
        //动态绑定背景图
        //require要用到拼接。
        //某些时候，../assets可能会失效，改成~@/assets试试
        backgroundImage: "url(" + require("@/assets/img/photo11.jpeg") + ") ",
        backgroundRepeat: "no-repeat",
        position: "relative",
        backgroundSize: "100% 100%",
      }
    }
  }
}
</script>

<style lang="scss">
.highlight {
  color: #235942;
  //background-color: #f8f9fa;
}

//248,249,250
//.nav-links {
//  flex-flow: row wrap;
//
//  > a {
//    margin-left: 0.5rem;
//    margin-right: 0.5rem;
//    text-decoration: none;
//    font-size: 1.15rem;
//    font-weight: 500;
//    color: #606266;
//  }
//
//  > a:hover {
//    color: var(--main-color);
//  }
//}
//
//.nav-link-active {
//  color: #A94708 !important;
//  border-bottom: 3px solid #A94708;
//
//  //border-bottom: 3px solid #5C1E2E;
//}
//.background {
//  display: flex;
//  justify-content: space-between;
//  margin-top: 0;
//  //padding: 0;
//  height: 100%;
//  width: 100%;
//  flex-wrap: wrap;
//
//  //opacity: 0.70;
//
//
//}

</style>
