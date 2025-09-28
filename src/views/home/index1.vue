<template>
  <div>
    <div style="background-color: #20386e;position: relative">
      <!--    网站亮点数字-->
      <div style="max-width: 1300px; margin: 0 auto">
        <div style="display:flex;justify-content:space-between;flex-wrap: wrap;width: 100%;padding-top: 20px">
          <div data-aos="fade-up" class="digit-card1">
            <div style="font-size:40px;font-weight:650;text-align:center;color:#8a71bb">
              <countTo ref="myNum" :startVal="startVal1" :endVal="endVal1" :duration="3000"></countTo>
            </div>
            <div style="font-size:16px;font-weight:480;text-align:center;color:#61718d;">
              Highlander Populations
            </div>
          </div>
          <div data-aos="fade-up" class="digit-card1">
            <div style="font-size:40px;font-weight:650;text-align:center;color:#c0402e">
              <countTo ref="myNum" :startVal="startVal2" :endVal="endVal2" :duration="3000"></countTo>
              +
            </div>
            <div style="font-size:16px;font-weight:480;text-align:center;color:#61718d;">
              Highlander Genomes
            </div>
          </div>
          <div data-aos="fade-up" class="digit-card1">
            <div style="font-size:40px;font-weight:650;text-align:center;color:#7ca83b">
              <countTo ref="myNum" :startVal="startVal3" :endVal="endVal3" :duration="3000"></countTo>
              MB
            </div>
            <div style="font-size:16px;font-weight:480;text-align:center;color:#61718d;">
              Novel Sequences
            </div>
          </div>
          <div data-aos="fade-up" class="digit-card1">
            <div style="font-size:40px;font-weight:650;text-align:center;color:#e8701a">
              <countTo ref="myNum" :startVal="startVal5" :endVal="endVal5" :duration="3000"></countTo>
            </div>
            <div style="font-size:16px;font-weight:480;text-align:center;color:#61718d;">
              Potential HAA Genes
            </div>
          </div>
          <div data-aos="fade-up" class="digit-card1">
            <div style="font-size:40px;font-weight:650;text-align:center;color:#2a96ef">
              <countTo ref="myNum" :startVal="startVal4" :endVal="endVal4" :duration="3000"></countTo>
              <!--              MB-->
            </div>
            <div style="font-size:16px;font-weight:480;text-align:center;color:#61718d;">
              Plateau-specific SVs
            </div>
          </div>
        </div>
      </div>
      <!--      <el-row :gutter="20" style="margin-top:20px">-->
      <!--        <el-col :span="9"><div class="grid-content bg-purple"></div></el-col>-->
      <!--        <el-col :span="15"><div class="grid-content bg-purple"></div></el-col>-->
      <!--      </el-row>-->
    </div>
    <!--    网站介绍+搜索栏-->

    <div class="cover-color"
         style="display:flex;
         flex-wrap: wrap;
         padding-bottom: 20px;
         padding-top: 10px">
      <!--      <div style="width: 100%;max-width: 1500px">-->
      <!--      <div style="width: 44%;margin-left: 1%;min-width: 500px;">-->
      <!--        <div style="padding: 35px 100px 20px 100px;-->
      <!--        position: absolute;-->
      <!--        right: 54%;-->
      <!--           width: 680px;-->
      <!--           color: #ffffff;-->
      <!--           font-size: 20px;-->
      <!--           font-weight: 480;-->
      <!--           text-align: left;-->
      <!--          word-spacing:5px-->
      <!--           /*max-width: 800px;*/-->
      <!--      ">-->
      <!--          &lt;!&ndash;          Pangenome.Highland &ndash;&gt;-->
      <!--          <i style="color: #f6870f;font-size: 28px">-->
      <!--            High</i>lander’-->
      <!--          <i style="color: #f6870f;font-size: 28px">-->
      <!--            pan</i>-genome database-->
      <!--          &lt;!&ndash;          HIGH.PAN&ndash;&gt;-->
      <!--          &lt;!&ndash;          provides&ndash;&gt;-->
      <!--          &lt;!&ndash;          builds&ndash;&gt;-->
      <!--          &lt;!&ndash;          the reference of highlanders who living at elevations higher than 3000&ndash;&gt;-->
      <!--          &lt;!&ndash;          meters,&ndash;&gt;-->
      <!--          &lt;!&ndash;          and provides novel sequences missing from the human reference genome (GRCh38).&ndash;&gt;-->
      <!--          &lt;!&ndash;          PanHigh &ndash;&gt;-->
      <!--          provides genomic data of multiple highland populations who live above 2500 meters as a research reference,-->
      <!--          and provides new sequences missing from the human reference genome (GRCh38).-->
      <!--        </div>-->
      <!--      </div>-->
      <!--      <div style="width: 54%;margin-top: 50px;margin-right: 1%;min-width: 500px">-->
      <!--        <el-form-->
      <!--            ref="ruleInputs"-->
      <!--            :model="ruleInputs"-->
      <!--            :inline="true"-->
      <!--            class="demo-form-inline"-->
      <!--            style="margin-left: 0"-->
      <!--        >-->
      <!--          <el-form-item>-->
      <!--            <el-select size="medium"-->
      <!--                       v-model="ruleInputs.valueChr"-->
      <!--                       clearable placeholder="select chr"-->
      <!--                       style="width: 120px;">-->
      <!--              <el-option-->
      <!--                  v-for="item1 in chrOptions"-->
      <!--                  :key="item1.valueChr"-->
      <!--                  :label="item1.label"-->
      <!--                  :value="item1.valueChr"-->
      <!--              >-->
      <!--              </el-option>-->
      <!--            </el-select>-->
      <!--          </el-form-item>-->
      <!--          &lt;!&ndash;      起始位置输入框&ndash;&gt;-->
      <!--          <el-form-item>-->
      <!--            <el-input-->
      <!--                size="medium"-->
      <!--                placeholder="start position"-->
      <!--                v-model="ruleInputs.inputStart"-->
      <!--                style="width: 120px;margin-right:0;color: #1D4193">-->
      <!--            </el-input>-->
      <!--          </el-form-item>-->
      <!--          <el-form-item>-->
      <!--            <a style="color:#f8f9fa;font-weight: 500">——</a>-->
      <!--            <el-input-->
      <!--                size="medium"-->
      <!--                placeholder="end position"-->
      <!--                v-model="ruleInputs.inputEnd"-->
      <!--                style="width: 120px;margin-left: 10px;margin-right: 0px">-->
      <!--            </el-input>-->
      <!--          </el-form-item>-->
      <!--&lt;!&ndash;          <el-form-item>&ndash;&gt;-->
      <!--&lt;!&ndash;            <el-input&ndash;&gt;-->
      <!--&lt;!&ndash;                size="medium"&ndash;&gt;-->
      <!--&lt;!&ndash;                placeholder="gene"&ndash;&gt;-->
      <!--&lt;!&ndash;                v-model="ruleInputs.inputGene"&ndash;&gt;-->
      <!--&lt;!&ndash;                style="width: 110px;margin-left: 0px;margin-right: 10px">&ndash;&gt;-->
      <!--&lt;!&ndash;            </el-input>&ndash;&gt;-->
      <!--&lt;!&ndash;          </el-form-item>&ndash;&gt;-->
      <!--          <button-->
      <!--              type="button"-->
      <!--              class="btn btn-outline-primary"-->
      <!--              style="color: #E7E5D6;-->
      <!--                            &#45;&#45;bs-btn-border-color:  #E7E5D6;-->
      <!--                            &#45;&#45;bs-btn-hover-color:#E7E5D6;-->
      <!--                            &#45;&#45;bs-btn-hover-bg: #2b4275;-->
      <!--                            &#45;&#45;bs-btn-hover-border-color: #E7E5D6;-->
      <!--                            &#45;&#45;bs-btn-active-color:   #1c3879;-->
      <!--                            &#45;&#45;bs-btn-active-bg:    rgb(22,46,101);-->
      <!--                            &#45;&#45;bs-btn-active-border-color: #E7E5D6;-->
      <!--                           "-->
      <!--          >-->
      <!--            <router-link-->
      <!--                :to="{name:'toSearch',params:this.ruleInputs}"-->
      <!--                style="text-decoration-line: none;color: #ffffff"-->
      <!--            >{{ "Search" }}-->
      <!--            </router-link>-->
      <!--          </button>-->
      <!--        </el-form>-->
      <!--        <p style="margin-left: 5px;margin-top: 0px;color: rgb(255,255,255);width: 700px;"> Please input-->
      <!--          <a style="font-weight: 500;color: rgb(255,171,19)">any one</a> or-->
      <!--          <a style="font-weight: 500;color: rgb(255,171,19)">more</a> of the-->
      <!--          <a style="text-decoration: underline;">chromosome</a>,-->
      <!--          <a style="text-decoration: underline;">start</a> position,-->
      <!--          <a style="text-decoration: underline;">end</a> position,or-->
      <!--          <a style="text-decoration: underline;">gene</a> to search for a gene or region.-->
      <!--        </p>-->

      <!--        &lt;!&ndash;查询示例数据说明&ndash;&gt;-->
      <!--        <div style="margin-top: 0;margin-bottom: 10px;color: rgb(248,249,250);margin-left: 5px">-->
      <!--          <a style="margin-right: 5px;font-weight: 450;font-size: 18px">Examples:</a> Chr:-->
      <!--          <a style="margin-right: 5px">chr1;</a> Region:-->
      <!--          <a style="margin-right: 5px">chr5:24574743-49600208 / chr5:24574743; </a> Gene:-->
      <!--          <a style="margin-left: 5px">CELF5</a>-->

      <!--        </div>-->
      <!--      </div>-->
      <!--      </div>-->

      <div style="max-width: 1300px; margin: 0 auto">
        <div style="display:flex;justify-content:space-between;flex-wrap: wrap;width: 100%;padding-top: 20px">
          <!-- 搜索 Novel Sequences-->
          <div data-aos="fade-up" class="digit-card3">
            <div style="
           color: #ffffff;
           font-size: 20px;
           font-weight: 480;
           text-align: left;
          word-spacing:5px
      ">
              <i style="color: #f6870f;font-size: 28px">
                High</i>lander’
              <i style="color: #f6870f;font-size: 28px">
                pan</i>-genome database
              provides genomic data of multiple highland populations who live above 2500 meters as a research reference,
              and provides new sequences missing from the human reference genome (GRCh38).
            </div>
          </div>
          <!-- 搜索  Potential HAA Genes-->
          <div data-aos="fade-up" class="digit-card4">
            <p style="margin-left: 5px;margin-top: 0px;color: rgb(255,255,255);"> Please input
              <a style="font-weight: 500;color: rgb(255,171,19)">any one</a> or
              <a style="font-weight: 500;color: rgb(255,171,19)">more</a> of the
              <a style="text-decoration: underline;">chromosome</a>,
              <a style="text-decoration: underline;">start</a> position,
              <a style="text-decoration: underline;">end</a> position,or
              <a style="text-decoration: underline;">gene</a> to search the non-reference gene sequences.
<!--              to search for a gene or region.-->
            </p>

            <el-form
                ref="ruleInputs"
                :model="ruleInputs"
                :inline="true"
                class="demo-form-inline"
                style="margin-left: 0"
            >
              <el-form-item>
                <el-select size="medium"
                           v-model="ruleInputs.valueChr"
                           clearable placeholder="select chr"
                           style="width: 120px;">
                  <el-option
                      v-for="item1 in chrOptionsNew"
                      :key="item1.valueChr"
                      :label="item1.label"
                      :value="item1.valueChr"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
              <!--      起始位置输入框-->
              <el-form-item>
                <el-input
                    size="medium"
                    placeholder="start position"
                    v-model="ruleInputs.inputStart"
                    style="width: 120px;margin-right:0;color: #1D4193">
                </el-input>
              </el-form-item>
              <el-form-item>
                <a style="color:#f8f9fa;font-weight: 500">——</a>
                <el-input
                    size="medium"
                    placeholder="end position"
                    v-model="ruleInputs.inputEnd"
                    style="width: 120px;margin-left: 10px;margin-right: 0px">
                </el-input>
              </el-form-item>
              <!--          <el-form-item>-->
              <!--            <el-input-->
              <!--                size="medium"-->
              <!--                placeholder="gene"-->
              <!--                v-model="ruleInputs.inputGene"-->
              <!--                style="width: 110px;margin-left: 0px;margin-right: 10px">-->
              <!--            </el-input>-->
              <!--          </el-form-item>-->
              <button
                  type="button"
                  class="btn btn-outline-primary"
                  style="color: #E7E5D6;
                            --bs-btn-border-color:  #E7E5D6;
                            --bs-btn-hover-color:#E7E5D6;
                            --bs-btn-hover-bg: #2b4275;
                            --bs-btn-hover-border-color: #E7E5D6;
                            --bs-btn-active-color:   #1c3879;
                            --bs-btn-active-bg:    rgb(22,46,101);
                            --bs-btn-active-border-color: #E7E5D6;
                           "
              >
                <router-link
                    :to="{name:'toSearch',params:this.ruleInputs}"
                    style="text-decoration-line: none;color: #ffffff"
                >{{ "Search" }}
                </router-link>
              </button>
            </el-form>

            <!--查询示例数据说明-->
            <div style="margin-top: 0;margin-bottom: 10px;color: rgb(248,249,250);margin-left: 5px">
              <a style="margin-right: 5px;font-weight: 450;font-size: 18px">Examples:</a>
<!--              Chr:-->
<!--              <a style="margin-right: 5px">chr1;</a> -->
              Region:
              <a style="margin-right: 5px">chr5:24574743-49600208 / chr5:24574743; </a> Gene:
              <a style="margin-left: 5px">CELF5</a>

            </div>
          </div>
          <!-- 搜索  Plateau-specific SVs-->

        </div>
      </div>

    </div>
    <!--  网站内容介绍-->
    <!--    <div style="background-color: #20386e;position: relative">-->


    <div class="cover-color2"
         style="position: relative;padding-bottom: 30px;background-color: #f7fafd">
      <!--        class="cover-color2"-->
      <!-- 网站功能/内容-->
      <div style="max-width: 1300px; margin: 0 auto">
        <div style="
        text-align: center;
        padding-top: 10px;
        text-transform: uppercase;
        letter-spacing: .2em;
        font-weight: 700;
        color: #006bf8;
        font-family: Avenir, Helvetica Neue, Arial, Helvetica, sans-serif;">
          <!--          Pangenome.Highland-->
          Pangenome database for Highland population genetics
        </div>
        <div style="display:flex;justify-content:space-between;flex-wrap: wrap;width: 100%;padding-top: 30px">
          <!-- 搜索 Novel Sequences-->
          <div data-aos="fade-up" class="digit-card2">
            <div style="font-size:28px;font-weight:650;text-align:left;color:#44484d">
              <i class="el-icon-zoom-in" style="color: #1a73e8;font-size:35px;font-weight: 800"></i>
              Novel Sequences
            </div>
            <div style="font-size:16px;font-weight:440;text-align:left ;color:#61718d;">
              We provide novel sequences in the genomes of populations living at high altitudes, which are of great
              significance for the study of high-altitude adaptation.
            </div>
          </div>
          <!-- 搜索  Potential HAA Genes-->
          <div data-aos="fade-up" class="digit-card2">
            <div style="font-size:28px;font-weight:650;text-align:left;color:#44484d">
              <i class="el-icon-s-operation" style="color: #1a73e8;font-size:35px;font-weight: 800"></i>
              Potential HAA Genes
            </div>
            <div style="font-size:16px;font-weight:400;text-align:left ;color:#61718d;">
              We provide SVs that are unique to populations living at high altitudes and annotate the SVs in detail to
              facilitate user query and comparison.
            </div>
          </div>
          <!-- 搜索  Plateau-specific SVs-->
          <div data-aos="fade-up" class="digit-card2">
            <div style="font-size:28px;font-weight:650;text-align:left;color:#44484d">
              <i class="el-icon-s-fold" style="color: #1a73e8;font-size:35px;"></i>
              Plateau-specific SVs
            </div>
            <div style="font-size:16px;font-weight:400;text-align:left ;color:#61718d;">
              We provide SVs that are unique to populations living at high altitudes and annotate the SVs in detail to
              facilitate user query and comparison.
            </div>
          </div>
          <div data-aos="fade-up" class="digit-card2">
            <div style="font-size:28px;font-weight:650;text-align:left;color:#44484d">
              <i class="el-icon-pie-chart" style="color: #1a73e8;font-size:35px;font-weight: 800"></i>
              AF in Highlanders
            </div>
            <div style="font-size:16px;font-weight:400;text-align:left ;color:#61718d;">
              We provide allele frequency information of important sites among ten high-altitude populations for
              users to query and reference.
            </div>
          </div>
          <div data-aos="fade-up" class="digit-card2">
            <div style="font-size:28px;font-weight:650;text-align:left;color:#44484d">
              <i class="el-icon-setting" style="color: #1a73e8;font-size:35px;font-weight: 800"></i>
              Functional tools
            </div>
            <div style="font-size:16px;font-weight:400;text-align:left ;color:#61718d;">
              We provide practical tools to enable users to compare the genomic information provided in the database
              with their own data to obtain valuable information.
            </div>
          </div>
          <div data-aos="fade-up" class="digit-card2">
            <div style="font-size:28px;font-weight:650;text-align:left;color:#44484d">
              <i class="el-icon-receiving" style="color: #1a73e8;font-size:35px;font-weight: 800"></i>
              Rich Resources
            </div>
            <div style="font-size:16px;font-weight:400;text-align:left ;color:#61718d;">
              We provide a large amount of research literature related to human high-altitude adaptation and provide
              detailed annotations for the data in the database.
            </div>
          </div>
        </div>
      </div>
    </div>
    <!--    老路画的封面图-->
    <!--    class="cover-color3"-->
    <div class="cover-color3"
         style="display:flex;
         justify-content:space-between;
         min-height: 300px;
         flex-wrap: wrap;
         padding-bottom: 10px;
         background-color: #f7fafd">
      <div style="max-width: 1200px; margin: 0 auto;">
        <div style="display:flex;justify-content:space-between;">
          <img data-aos="fade-right" src="@/assets/img/home/homeImg.png"
               style="width:1200px;height:620px;border-radius: 5px;">
        </div>

      </div>
    </div>
  </div>

</template>

<script>
import {chrOptions,chrOptionsNew} from "@/utils/geneConstant";
// import {validAllele, cmpAllele} from '@/utils/validate'
import countTo from 'vue-count-to';

export default {
  components: {
    chrOptions, countTo,chrOptionsNew
  },
  data() {

    // 定义一下参数
    return {
      startVal1: 0,
      endVal1: 10,
      startVal2: 0,
      endVal2: 1500,
      startVal3: 0,
      endVal3: 1037,
      startVal4: 0,
      endVal4: 20648,
      startVal5: 0,
      endVal5: 1685,
      chrOptions,
      chrOptionsNew,

      inputStart: '',
      inputEnd: '',
      inputGene: '',
      value: '',
      valueChr: '',

      aqHome: {
        valueChr: '',
        inputStart: '',
        inputEnd: '',
        inputGene: ''
      },
      // 本项目表单中的数据
      ruleInputs: {
        valueChr: '',
        inputStart: '',
        inputEnd: '',
        inputGene: ''
      },

    }


  },

  methods: {
    //点击名字直接跳转，会用到
    handleAlleleDetail(allele) {
      this.$router.push({
        path: `/hlaallele/detail`,
        query: {
          allele
        }
      })
    },
  },

}

</script>

<style lang="scss" scoped>
@import '@/scss/index.scss';

.background {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  margin-top: 20px;
  padding: 0;
  //height:700px;
  width: 100%;
  border-radius: 2px;
  //opacity: 0.90;
  opacity: 1;
  flex-wrap: wrap;
}

//设置卡片的样式
.box-card {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0;
  flex-wrap: wrap;
  width: 100%;
  //height: 60%;
  position: relative;
  padding: 0 0 20px;
  background-color: #20386e; //设置透明度
  //border-radius: 10px;

}

.digit-card1 {
  //background-color: rgba(218, 239, 222, 0.5);
  background-color: #eef3fd;
  //background-color: rgb(246, 248, 252);
  margin-top: 10px;
  //background-color: #F5F7FA;
  border-radius: 10px;
  padding: 10px 20px;
  //margin-left: 60px;
  width: 240px;
  box-shadow: 8px 5px 0 0 #82a7f3; /*右边阴影 */
  transition: all 0.2s linear;

  &:hover {
    transform: scale(1.1, 1.1);
    filter: contrast(130%);
  }
}

.digit-card4 {
  margin-top: 10px;
  border-radius: 5px;
  padding: 10px 20px;
  width: 750px;
  //box-shadow: 10px 5px 0 0 #82a7f3; /*右边阴影 */
}

.digit-card3 {
  //margin-top: 10px;
  border-radius: 5px;
  padding: 10px 20px;
  width: 520px;
  //box-shadow: 10px 5px 0 0 #82a7f3; /*右边阴影 */
}

.digit-card2 {
  //background-color: rgba(218, 239, 222, 0.5);
  background-color: rgba(255, 255, 255, 0.15);
  //background-color: rgb(246, 248, 252,0.5);
  margin-top: 10px;
  //background-color: #F5F7FA;
  border-radius: 5px;
  padding: 10px 20px;
  //margin-left: 60px;
  width: 400px;
  //box-shadow: 10px 5px 0 0 #82a7f3; /*右边阴影 */

  transition: all 0.2s linear;

  &:hover {
    transform: scale(1.1, 1.1);
    filter: contrast(200%);
  }
}

.digit-card {
  //background-color: rgba(218, 239, 222, 0.5);
  background-color: rgba(232, 242, 248, 0.3);
  margin-top: 10px;
  //background-color: #F5F7FA;
  border-radius: 10px;
  padding: 10px 20px;
  //margin-left: 60px;
  width: 350px;
  box-shadow: 10px 5px 0 0 #82a7f3; /*右边阴影 */


  transition: all 0.2s linear;

  &:hover {
    transform: scale(1.1, 1.1);
    filter: contrast(130%);

  }

}

.cover-color {
  //min-width: 1200px;
  background: #73aeea; /* fallback for old browsers */
  background: -webkit-linear-gradient(to top, #73aeea, #20386e); /* Chrome 10-25, Safari 5.1-6 */
  background: linear-gradient(to top, #73aeea, #20386e); /* W3C, IE 10+/ Edge, Firefox 16+, Chrome 26+, Opera 12+, Safari 7+ */
}

.cover-color2 {
  //min-width: 1200px;
  background: #fafcfd; /* fallback for old browsers */
  //, #e0effd
  //, #e8f3fd, #e8f3fd, #e8f3fd
  background: -webkit-linear-gradient(to top, #eef7fd, #eef7fd, #eef7fd, #e0effd, #73aeea); /* Chrome 10-25, Safari 5.1-6 */
  background: linear-gradient(to top, #eef7fd, #eef7fd, #eef7fd, #e0effd, #73aeea); /* W3C, IE 10+/ Edge, Firefox 16+, Chrome 26+, Opera 12+, Safari 7+ */
}

.cover-color3 {
  //min-width: 1200px;
  background: #eef7fd; /* fallback for old browsers */
  background: -webkit-linear-gradient(to top, #fcfcfd, #eef7fd); /* Chrome 10-25, Safari 5.1-6 */
  background: linear-gradient(to top, #fcfcfd, #eef7fd); /* W3C, IE 10+/ Edge, Firefox 16+, Chrome 26+, Opera 12+, Safari 7+ */
}

.sq-digit {
  font-size: 40px;
  font-weight: 650;
  color: #1D4193
}

.sq-digit-container {
  padding: 10px 0;
  margin-right: 10px;
  border-radius: 10px;
  background-color: rgba(190, 243, 164, 0.3);
  text-align: center;
  // border-right: 1px solid #DCDFE6;
  width: 220px;
  margin-top: 10px;
}

.el-row {
  margin-bottom: 20px;

  &:last-child {
    margin-bottom: 0;
  }
}

.el-col {
  border-radius: 4px;
}

.bg-purple-dark {
  background: #99a9bf;
}

.bg-purple {
  background: #d3dce6;
}

.bg-purple-light {
  background: #e5e9f2;
}

.grid-content {
  border-radius: 4px;
  min-height: 36px;
}

.row-bg {
  padding: 10px 0;
  background-color: #f9fafc;
}
</style>
