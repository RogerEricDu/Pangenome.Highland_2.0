<template>
  <div style="max-width: 1200px; margin: 0 auto">
    <div class="container">
      <el-tabs :tab-position="tabPosition">
        <el-tab-pane label="Team" style="padding:0 ">
          <Team/>
        </el-tab-pane>
        <el-tab-pane label="Contact Us">
          <div class="module">
            <h2>
              Contact Us
            </h2>
            <div style="display: flex;flex-wrap: wrap;justify-content: space-between;margin-top: 20px;">
              <div data-aos="fade-up" class="col-sm">
                <div class="icon-group">
                  <div class="icon-border">
                    <img src="@/assets/img/about/Group.svg" class="icon-img">
                  </div>
                  <div style="width: 420px;">
                    <p class="icon-title">Group</p>
                    <h6>Human Population Omics Group</h6>
                  </div>
                </div>
              </div>

              <div data-aos="fade-up" class="col-sm">
                <div class="icon-group">
                  <div class="icon-border">
                    <img src="@/assets/img/about/institution.svg" class="icon-img">
                  </div>
                  <div style="width: 420px;">
                    <p class="icon-title">Institution</p>
                    <h6>Fudan University</h6>
                  </div>
                </div>
              </div>

              <div data-aos="fade-up" class="col-sm">
                <div class="icon-group">
                  <div class="icon-border">
                    <img src="@/assets/img/about/mail.svg" class="icon-img">
                  </div>
                  <div style="width: 420px;">
                    <p class="icon-title">Email</p>
                    <h6>humpog@fudan.edu.cn</h6>
                  </div>
                </div>
              </div>

              <div data-aos="fade-up" class="col-sm">
                <div class="icon-group">
                  <div class="icon-border">
                    <img src="@/assets/img/about/address.svg" class="icon-img">
                  </div>
                  <div style="width: 420px;">
                    <p class="icon-title">Address</p>
                    <h6>School of Life Sciences, Song Hu Road 2005, Fudan University (Jiangwan Campus), Shanghai, China,
                      200438</h6>
                  </div>
                </div>
              </div>
            </div>
            <img src="@/assets/img/about/address1.png"
                 style="width: 100%;margin-bottom: 10px;">
          </div>
        </el-tab-pane>
        <el-tab-pane label="Update" style="padding:0 ">
          <Update/>
        </el-tab-pane>

      </el-tabs>
    </div>
  </div>
</template>

<script>

import Update from './components/Update'
import Team from './components/Team'

export default {
  components: {Team, Update},

  // eslint-disable-next-line vue/multi-word-component-names
  name: 'About',
  data() {
    return {
      tabPosition: 'left'
    }
  },
}

</script>

<style lang="scss" scoped>
@import '@/scss/index.scss';

.el-tabs__content {
  overflow: hidden;
  position: relative;
}

.title {
  //background-color: #f6f8fd;
  border-radius: 5px;
  height: 60px;
  color: #285fca;
  line-height: 60px;
  font-size: 24px;
  font-weight: 540;
  padding-left: 15px;
}

.icon-group {
  display: flex;
  justify-content: space-between;
  width: 490px;
  margin-bottom: 20px;
}

.icon-border {
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 100%;
  border: 1.5px solid #e4e7ed;
  width: 55px !important;
  height: 55px;
  //box-shadow: 0 4px 15px 0 rgb(0 0 0 / 10%);
}

.icon-img {
  display: inline-block;
  height: 30px;
  width: 30px;
  position: absolute;
  margin: auto;
}

.icon-title {
  margin-top: 7px;
  margin-bottom: 2px;
  color: #909399;
}

h4 {
  margin: 0;
}

.card-title {
  margin-left: 8px;
  font-size: 20px;
  color: #5F74A4FF;
}

p {
  color: #606266;
  font-size: 18px;
}
</style>
