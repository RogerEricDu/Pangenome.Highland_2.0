<template>
  <div style="max-width: 1300px; margin: 0 auto;">
    <div style="padding:10px 10px">
      <div style="background-color: rgba(9,137,241,0.03);">
        <div style="margin-top: 20px;">
          <!--    可以跳转help界面的蓝条-->
          <header-title
              text="High-Altitude Adaptation-Related Genes Search"
              path="/userGuide"
          />
          <!--          <p style="margin-top: 20px;color: rgba(29,65,147,0.74)">-->
          <!--            * Please use one or more search criteria to retrieve results-->
          <!--          </p>-->
          <!--    输入框，用户输入自己的搜索条件-->
          <el-form
              ref="ruleInputs"
              :model="ruleInputs"
              :inline="true"
              class="demo-form-inline"
              style="margin-top: 15px;margin-left: 15px"
          >
            <el-form-item>
              <el-input
                  size="large"
                  placeholder="gene"
                  v-model="ruleInputs.inputGene"
                  style="width: 200px;margin-left: 5px;margin-right: 10px">
              </el-input>
            </el-form-item>

            <el-form-item>
              <el-button
                  type="primary"
                  round
                  @click="handleSearch"
                  size="mini"
                  style="height: 45px;width: 120px"
              >🔍 Search
              </el-button>
            </el-form-item>
          </el-form>

          <!--查询示例数据说明-->
          <!--          <div style="margin-top: 0;margin-bottom: 30px;color: rgba(48,74,134,0.82);margin-left: 5px">-->
          <!--            <a style="margin-right: 5px;font-weight: 450;font-size: 18px">Examples:</a> Chr:-->
          <!--            <a style="margin-right: 5px">chr1;</a> Region:-->
          <!--            <a style="margin-right: 5px">chr5:24574743-49600208 / chr5:24574743 </a>-->
          <!--          </div>-->


          <!--    数据的表格-->
          <div class="table-container">
            <div class="table-main">
              <el-table :data="paperList" stripe border style="width: 100%" max-height="850"
                                @selection-change="handleSelectionChange">

              <el-table-column
                                    type="selection"
                                    width="45"
                                    fixed="left">
                                </el-table-column>
                <el-table-column prop="gene" label="Gene" width="80" fixed="left">
                  <template slot-scope="{ row: {gene} }">

                    <router-link type="primary"
                                 :to="{name:'toGeneAnnotation',params:{gene:gene}}"
                                 :class="{ notavailable: !gene }"
                                 style="text-decoration: none;">
                      {{ gene }}
                    </router-link>
                  </template>
                </el-table-column>
                <el-table-column prop="reportedRegion" label="Reported Region" width="160"/>
                <el-table-column prop="reportedYear" label="Reported Year" width="160"/>
                <el-table-column prop="reference" label="Reference" width="280"/>
                <el-table-column prop="link" label="Link" width="100">
                  <template slot-scope="{ row: {link} }">
                    <a class="detail_value_link" style="text-decoration: none;"
                       :href="link">
                      link
                    </a>
                  </template>
                </el-table-column>
                <el-table-column prop="journal" label="Journal" width="280">
                  <template slot-scope="{ row: {journal} }">
                    <el-tag type="success">
                      {{ journal }}
                    </el-tag>
                  </template>
                </el-table-column>

                <el-table-column prop="cms" label="CMS" width="80">
                  <template slot-scope="{ row: {cms} }">
                    <el-tag :type="methodType1[cms]">
                      {{ cms }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="fst" label="FST" width="80">
                  <template slot-scope="{ row: {fst} }">
                    <el-tag :type="methodType1[fst]">
                      {{ fst }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="deltaDaf" label="deltaDaf" width="100">
                  <template slot-scope="{ row: {deltaDaf} }">
                    <el-tag :type="methodType1[deltaDaf]">
                      {{ deltaDaf }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="pbs" label="PBS" width="80">
                  <template slot-scope="{ row: {pbs} }">
                    <el-tag :type="methodType1[pbs]">
                      {{ pbs }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="lsbl" label="LSBL" width="100">
                  <template slot-scope="{ row: {lsbl} }">
                    <el-tag :type="methodType1[lsbl]">
                      {{ lsbl }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="hisScore" label="hisScore" width="100">
                  <template slot-scope="{ row: {hisScore} }">
                    <el-tag :type="methodType1[hisScore]">
                      {{ hisScore }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="xpehh" label="XPEHH" width="80">
                  <template slot-scope="{ row: {xpehh} }">
                    <el-tag :type="methodType1[xpehh]">
                      {{ xpehh }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="xpclr" label="XPCLR" width="80">
                  <template slot-scope="{ row: {xpclr} }">
                    <el-tag :type="methodType1[xpclr]">
                      {{ xpclr }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="ihs" label="IHS" width="80">
                  <template slot-scope="{ row: {ihs} }">
                    <el-tag :type="methodType1[ihs]">
                      {{ ihs }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="cadd" label="CADD" width="80">
                  <template slot-scope="{ row: {cadd} }">
                    <el-tag :type="methodType1[cadd]">
                      {{ cadd }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="cadd" label="GERP" width="80">
                  <template slot-scope="{ row: {cadd} }">
                    <el-tag :type="methodType1[cadd]">
                      {{ cadd }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="eigen" label="EIGEN" width="80">
                  <template slot-scope="{ row: {eigen} }">
                    <el-tag :type="methodType1[eigen]">
                      {{ eigen }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="tajimasd" label="tajimaSD" width="120">
                  <template slot-scope="{ row: {tajimasd} }">
                    <el-tag :type="methodType1[tajimasd]">
                      {{ tajimasd }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="wglrh" label="WGLRH" width="80">
                  <template slot-scope="{ row: {wglrh} }">
                    <el-tag :type="methodType1[wglrh]">
                      {{ wglrh }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="rfmix" label="RFMIX" width="80">
                  <template slot-scope="{ row: {rfmix} }">
                    <el-tag :type="methodType1[rfmix]">
                      {{ rfmix }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="hp" label="HP" width="80">
                  <template slot-scope="{ row: {hp} }">
                    <el-tag :type="methodType1[hp]">
                      {{ hp }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="vst" label="VST" width="80">
                  <template slot-scope="{ row: {vst} }">
                    <el-tag :type="methodType1[vst]">
                      {{ vst }}
                    </el-tag>
                  </template>
                </el-table-column>
              </el-table>
              <!--              -->
              <!--              <el-table-->
              <!--                  :data="paperList"-->
              <!--                  stripe style="width: 100%"-->
              <!--                  :header-cell-style="{background:'#365791',color:'#ffffff'}"-->
              <!--                  @selection-change="handleSelectionChange">-->
              <!--                >-->
              <!--          开始每一列的参数设置，格式设置-->

            </div>
            <div class="table-footer">
              <!--              <el-button-->
              <!--                  style="font-weight:600;font-size:0.5rem;letter-spacing:2px"-->
              <!--                  size="medium"-->
              <!--                  @click="handleExport"-->
              <!--              >-->
              <!--                EXPORT SELECTED-->
              <!--              </el-button>-->
              <el-button
                  style="font-weight:600;font-size:0.5rem;letter-spacing:2px"
                  size="medium"
                  @click="exportTable"
              >
                EXPORT THE CURRENT PAGE
              </el-button>
              <el-pagination
                  background
                  style="text-align:right;"
                  :current-page.sync="paginationParams.page"
                  :page-sizes="[10, 20, 50, 100]"
                  :page-size="paginationParams.size"
                  layout="sizes, prev, pager, next, jumper"
                  @size-change="handleSizeChange"
                  @current-change="handleCurrentChange"
                  :total="paginationParams.total"
              />
              <!--              layout:需要显示什么，这里就写什么，现在把总数删掉了，total字段-->
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import HeaderTitle from '@/components/HeaderTitle'
import {chrOptions, geneData, svList, selectOptions, paperList} from '@/utils/geneConstant'
import {getpaperListNew, getSVListNew} from "@/api/query";
import {exportArrayToExcel} from "@/utils/export";
import XLSX from "xlsx";
import FileSaver from "file-saver";

export default {

  // eslint-disable-next-line vue/no-unused-components
  components: {HeaderTitle, chrOptions, geneData, selectOptions, svList,},
  data() {
    return {
      // aqHome:this.$route.params.ruleInputs,
      reputeType: {
        'CNV': 'primary',
        'INS': 'success',
        'DEL': 'warning',
        // 'DUP':'info',
        'DUP': 'danger',

      },
      repute2Type: {
        CNVnator: 'primary',
        BreakDancer: 'success',
        Lumpy: 'danger',
        Manta: 'warning',

        // 'DUP':'info',

      },
      methodType1: {
        'Y': 'danger',
        'N': 'primary',
      },
      svList,
      paperList:[{
        cadd: "N",
        cms: "N",
        deltaDaf: "Y",
        eigen: "N",
        fst: "Y",
        gene: "EPAS1",
        gerp: "N",
        hisScore: "N",
        hp: "N",
        ihs: "N",
        journal: "PNAS",
        link: "https://doi.org/10.1073/pnas.1002443107",
        lsbl: "Y",
        pbs: "Y",
        reference: "Natural selection on EPAS1 (HIF2α) associated with low hemoglobin concentration in Tibetan highlanders.",
        reportedRegion: "Tibet",
        reportedSpecies: "Human",
        reportedYear: 2010,
        rfmix: "N",
        tajimasd: "N",
        vst: "N",
        wglrh: "N",
        xpclr: "Y",
        xpehh: "N",}],
      // svListNew,
      multipleSelection: [],

      geneDataUse: [],
      chrOptions,
      geneData,
      selectOptions,
      formInline: {
        user: '',
        region: ''
      },
      inputStart: '',
      inputEnd: '',
      inputGene: '',
      // value: '',
      valueChr: '',
      //起始位置的有效判断逻辑，定义一下参数（）

      // select框的选项
      //删掉了一些参数
      //表单中的数据
      aq: {
        gene: "",
        chr: "",
        "start": "",
        "end": "",
        "svType": "",
        "method": "",
        "orderBy": "",
        "isAsc": "",
        "page": 0,
        "size": 0
      },

      ruleInputs: {
        // valueChr: '',
        // inputStart: '',
        // inputEnd: '',
        // inputGene: ''
        "chr": "",
        "start": "",
        "end": "",
        "svType": "",
        "gene": "",
        "method": "",
      },

      // 翻页组件相关参数
      paginationParams: {
        total: 0,
        page: 1,
        size: 20,
        // sort: '+allele'
      },
      defaultPaginationParams: {
        total: 0,
        page: 1,
        size: 20,
        // sort: '+allele'
      }


    }
  },

  created() {
    // if (this.$route.params !== undefined) {
    //   this.aq.calcStart = this.$route.params.inputStart
    //   this.aq.calcEnd = this.$route.params.inputEnd
    //   this.aq.gene = this.$route.params.inputGene
    //   this.aq.chr = this.$route.params.valueChr
    // }
    // console.log('HometoSearch params is---------- ', this.$route.params);
    // console.log('HometoSearch params is---------- ', this.$route.params);
    this.getpaperList(this.aq)
  },

  // created() {
  //   this.$bus.$on('searchContigsList', data => {
  //     //经测试可以接收到
  //     console.log("---after----SideFilter Contigs query is ")
  //     console.log(data)
  //     // data 是对象，要获取里面的数据赋值
  //     this.aq = data.data
  //     console.log("---before----调用 this.getContigList() ", this.aq)
  //     this.getContigList()
  //     console.log("---after----调用 this.getContigList() ")
  //
  //   })
  //   console.log("===after----SideFilter Contigs query is ", this.$route.params)
  //   // 首页跳转的功能先注释掉，后面改到侧边栏去。
  //   // 二编，发现逻辑可以共存，不用注释，这一段适用于页面跳转过来的逻辑
  //   if (this.$route.params !== undefined) {
  //     this.aq.calcStart = this.$route.params.inputStart
  //     this.aq.calcEnd = this.$route.params.inputEnd
  //     this.aq.gene = this.$route.params.inputGene
  //     this.aq.chr = this.$route.params.valueChr
  //   }
  //   console.log('HometoSearch params is---------- ', this.$route.params);
  //   this.getContigList(this.aq)
  // },

  methods: {
    exportTable()
    {
      if (this.multipleSelection.length === 0) {
        this.$message({
          message: 'please select at least one data to export',
          type: 'warning'
        })
        return
      }else {
        const worksheet = XLSX.utils.json_to_sheet(this.multipleSelection);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
        const excelBuffer = XLSX.write(workbook, {
          bookType: 'xlsx',
          type: 'array'
        });
        const blob = new Blob([excelBuffer], {type: 'application/vnd.ms-excel'});
        FileSaver.saveAs(blob, 'table'); // 下载文件 文件名
      }

    },
    //每页数据量的改变，会用到
    handleSizeChange(val) {
      this.paginationParams.size = val
      this.getpaperList()
    },
    //页码的改变，会用到
    handleCurrentChange(val) {
      this.paginationParams.page = val
      this.getpaperList()
    },

    handleExport() {
      if (this.multipleSelection.length === 0) {
        this.$message({
          message: 'please select at least one data to export',
          type: 'warning'
        })
        return
      }
      // TODO 需要修改
      const header = [
        'Contig', 'Sample', 'Chr', 'Category', 'Length', 'Strand', 'CDS Length', 'Exon Number', 'Gene', 'Start', 'End', "isCalc"]
      exportArrayToExcel(this.multipleSelection, header)
    },


    handleSearch() {
      // 去除一些空格啥的
      // this.aq.start = this.ruleInputs.start.trim(),
      //     this.aq.end = this.ruleInputs.end.trim(),
      this.aq.gene = this.ruleInputs.inputGene,
          this.aq.chr = this.ruleInputs.valueChr,
          this.aq.svType = this.ruleInputs.svType,
          this.aq.method = this.ruleInputs.method,
          // 将处理好的搜索参数传递到兄弟组件AlleleList
          console.log('----- paperList query is ', this.aq),
          this.getpaperList(this.aq)
    },


    onSubmit() {
      console.log('submit!');
    },
    //勾选☑️的逻辑
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },

    async getpaperList(query) {
      // if (query !== undefined) {
      //   this.aq = query
      // }
      console.log('paginationParams is ', this.paginationParams)

      query = {
        ...this.aq,
        ...this.paginationParams
      }
      //设置前端传给后端的  json对象
      const params = query;
      console.log('paperList query is ', params)
      await getpaperListNew(params)
          .then((response) => {
            const {data, total, page, size} = response.data
            console.log('====== getpaperListNew response.data is ', data)
            this.paperList = response.data
            // 师兄的后端服务 服务器上的 后面三行不用注释掉
            //一共有几页
            this.paginationParams.total = response.total
            //分页的页码，从1开始
            this.paginationParams.page = response.page
            //每页的数量
            this.paginationParams.size = response.size
            this.tableLoading = false
          })
          .catch((error) => {
            // this.$message({
            //   message: 'fetch allele frequency list error ' + error,
            //   type: 'error'
            // })
            console.log(error)
            this.tableLoading = false
          })
    }
  }
}
</script>


<style lang="scss" scoped>
@import '@/scss/index.scss';

.demo-pagination-block + .demo-pagination-block {
  margin-top: 10px;
}

.demo-pagination-block .demonstration {
  margin-bottom: 16px;
}

.table-container {
  //height: calc(100vh - 56px - 60px);
  //padding: 30px 60px;
  > .table-main {
    min-height: 600px;

    > .el-table {
      color: #303133 !important;
      //font-weight: bold;
      font-size: 15px;
      margin-bottom: 20px;

    }

    margin-bottom: 20px;

  }

  > .table-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 20px;
    margin-bottom: 20px;

  }

  margin-bottom: 100px;

}

.el-select .el-input {
  width: 130px;
}

.input-with-select .el-input-group__prepend {
  background-color: #fff;
}

.tableGene {
  .cell:empty::before {
    content: "-";
    color: gray;
  }

  .is-leaf {
    .cell:empty::before {
      content: "-";
      color: gray;
    }
  }
}

.notavailable {
  color: #afadad;
  font-size: 8px !important;
  font-weight: 300;
  text-transform: uppercase
}

p > b {
  color: #1D4193;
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
  background-color: rgba(218, 230, 239, 0.3);
  text-align: center;
  // border-right: 1px solid #DCDFE6;
  width: 220px;
  margin-top: 10px;
}

.digit-card {
  //background-color: rgba(218, 239, 222, 0.5);
  background-color: rgba(218, 230, 239, 0.3);
  margin-top: 10px;
  //background-color: #F5F7FA;
  border-radius: 10px;
  padding: 10px 20px;
  //margin-left: 60px;
  width: 350px;
}

.card-title {
  font-size: 20px;
  padding: 1rem 0rem;
}

.card-content {
  font-size: 18px;
}

p {
  color: #606266;
}

</style>
