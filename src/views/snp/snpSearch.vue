<template>
  <div style="max-width: 1300px; margin: 0 auto;">
    <div style="padding:10px 10px">
      <div style="background-color: rgba(9,137,241,0.03);">
        <div style="margin-top: 20px;">
          <!--    可以跳转help界面的蓝条-->
          <header-title
              text="SNP Search"
              path="/userGuide"
          />
          <p style="margin-top: 20px;color: rgba(29,65,147,0.74)">
            * Please use one or more search criteria to retrieve results
          </p>
          <!--    输入框，用户输入自己的搜索条件-->
          <el-form
              ref="ruleInputs"
              :model="ruleInputs"
              :inline="true"
              class="demo-form-inline"
              style="margin-left: 0"
          >
            <!--      染色体选择器-->
            <el-form-item>
              <el-select
                  size="large"
                  v-model="ruleInputs.valueChr"
                  clearable placeholder="select chr" style="width: 200px;">
                <el-option
                    v-for="item1 in chrOptions"
                    :key="item1.valueChr"
                    :label="item1.label"
                    :value="item1.valueChr">
                </el-option>
              </el-select>
            </el-form-item>
            <!--      起始位置输入框-->
            <el-form-item>
              <el-input
                  size="large"
                  placeholder="start position"
                  v-model="ruleInputs.inputStart"
                  style="width: 200px;margin-right:0;color: #1D4193">
              </el-input>
            </el-form-item>
            <el-form-item>
              <a style="color:#a6a4a4;">——</a>
              <el-input
                  size="large"
                  placeholder="end position"
                  v-model="ruleInputs.inputEnd"
                  style="width: 200px;margin-left: 5px;margin-right: 10px">
              </el-input>
            </el-form-item>

            <!-- rsID输入框 -->
            <el-form-item>
              <el-input
                  size="large"
                  placeholder="rsID (e.g. rs123456)"
                  v-model="ruleInputs.rsId"
                  style="width: 200px; margin-right: 10px; color: #1D4193">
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
          <div style="margin-top: 0;margin-bottom: 30px;color: rgba(48,74,134,0.82);margin-left: 5px">
            <a style="margin-right: 5px;font-weight: 450;font-size: 18px">Examples:</a> Chr:
            <a style="margin-right: 5px">chr1;</a> Region:
            <a style="margin-right: 5px">chr5:24574743-49600208 / chr5:24574743 </a>
          </div>


          <!--    数据的表格-->
          <div class="table-container">
            <div class="table-main">
              <el-table v-loading="tableLoading" :data="snvList" stripe border style="width: 100%"   max-height="920">
                <el-table-column
                    type="selection"
                    width="45"
                    fixed="left">
                </el-table-column>
                <el-table-column prop="rsId" label="RS ID" width="130" fixed="left">
                  <template slot-scope="{ row: {rsId} }">
                      <span v-if="rsId !=='.'">
                        <a class="detail_value_link"
                           :href=" 'https://pog.fudan.edu.cn/pggsnv/list.html?key='+ rsId">
                          {{ rsId }}
                        </a>
                      </span>
                    <span v-else>
                        <a style="color: #93959a;text-decoration: none;">
                   .
                </a>
                      </span>
                  </template>

                </el-table-column>
                <el-table-column prop="chr" label="Chromosome" width="130" fixed="left"/>
                <el-table-column prop="position" sortable label="Position" width="130" fixed="left"/>
                <el-table-column prop="ref" label="Reference Allele" width="150">
                  <template slot-scope="{ row: {ref} }">
                    <el-tag
                        effect="dark"
                        :type="reputeType[ref]"
                        disable-transitions> {{ ref }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="alt" label="Alternative Allele" width="155">
                  <template slot-scope="{ row: {alt} }">
                    <el-tag
                        effect="dark"
                        :type="reputeType[alt]"
                        disable-transitions> {{ alt }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="alleleCount" sortable label="Allele Count(/976)" width="190"></el-table-column>
                <el-table-column prop="alleleFrequency" sortable label="Allele Frequency(%)" width="210">
                  <template slot-scope="{ row: {alleleFrequency} }">
                    <span v-if="alleleFrequency<25">
                       <el-tag type="primary">{{ alleleFrequency.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="alleleFrequency<50">
                       <el-tag type="success">{{ alleleFrequency.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="alleleFrequency<75">
                       <el-tag type="warning">{{ alleleFrequency.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else>
                       <el-tag type="danger">{{ alleleFrequency.toFixed(2) }}</el-tag>
                    </span>
                  </template>
                </el-table-column>
                <el-table-column prop="afBalti" sortable label="Balti(%)" width="130">
                  <template slot-scope="{ row: {afBalti} }">
                    <span v-if="afBalti<25">
                       <el-tag type="primary">{{ afBalti.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="afBalti<50">
                       <el-tag type="success">{{ afBalti.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="afBalti<75">
                       <el-tag type="warning">{{ afBalti.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else>
                       <el-tag type="danger">{{ afBalti.toFixed(2) }}</el-tag>
                    </span>
                  </template>
                </el-table-column>
                <el-table-column prop="afDeng" sortable label="Deng(%)" width="130">
                  <template slot-scope="{ row: {afDeng} }">
                    <span v-if="afDeng<25">
                       <el-tag type="primary">{{ afDeng.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="afDeng<50">
                       <el-tag type="success">{{ afDeng.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="afDeng<75">
                       <el-tag type="warning">{{ afDeng.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else>
                       <el-tag type="danger">{{ afDeng.toFixed(2) }}</el-tag>
                    </span>
                  </template>
                </el-table-column>
                <el-table-column prop="afGongbo" sortable label="Gongbo(%)" width="150">
                  <template slot-scope="{ row: {afGongbo} }">
                    <span v-if="afGongbo<25">
                       <el-tag type="primary">{{ afGongbo.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="afGongbo<50">
                       <el-tag type="success">{{ afGongbo.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="afGongbo<75">
                       <el-tag type="warning">{{ afGongbo.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else>
                       <el-tag type="danger">{{ afGongbo.toFixed(2) }}</el-tag>
                    </span>
                  </template>
                </el-table-column>
                <el-table-column prop="afHan" sortable label="Han(%)" width="130">
                  <template slot-scope="{ row: {afHan} }">
                    <span v-if="afHan<25">
                       <el-tag type="primary">{{ afHan.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="afHan<50">
                       <el-tag type="success">{{ afHan.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="afHan<75">
                       <el-tag type="warning">{{ afHan.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else>
                       <el-tag type="danger">{{ afHan.toFixed(2) }}</el-tag>
                    </span>
                  </template>
                </el-table-column>
                <el-table-column prop="afKashmiri" sortable label="Kashmiri(%)" width="150">
                  <template slot-scope="{ row: {afKashmiri} }">
                    <span v-if="afKashmiri<25">
                       <el-tag type="primary">{{ afKashmiri.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="afKashmiri<50">
                       <el-tag type="success">{{ afKashmiri.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="afKashmiri<75">
                       <el-tag type="warning">{{ afKashmiri.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else>
                       <el-tag type="danger">{{ afKashmiri.toFixed(2) }}</el-tag>
                    </span>
                  </template>
                </el-table-column>
                <el-table-column prop="afLuhba" sortable label="Luhba(%)" width="130">
                  <template slot-scope="{ row: {afLuhba} }">
                    <span v-if="afLuhba<25">
                       <el-tag type="primary">{{ afLuhba.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="afLuhba<50">
                       <el-tag type="success">{{ afLuhba.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="afLuhba<75">
                       <el-tag type="warning">{{ afLuhba.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else>
                       <el-tag type="danger">{{ afLuhba.toFixed(2) }}</el-tag>
                    </span>
                  </template>
                </el-table-column>
                <el-table-column prop="afMonba" sortable label="Monba(%)" width="130">
                  <template slot-scope="{ row: {afMonba} }">
                    <span v-if="afMonba<25">
                       <el-tag type="primary">{{ afMonba.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="afMonba<50">
                       <el-tag type="success">{{ afMonba.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="afMonba<75">
                       <el-tag type="warning">{{ afMonba.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else>
                       <el-tag type="danger">{{ afMonba.toFixed(2) }}</el-tag>
                    </span>
                  </template>
                </el-table-column>
                <el-table-column prop="afSherpa" sortable label="Sherpa(%)" width="130">
                  <template slot-scope="{ row: {afSherpa} }">
                    <span v-if="afSherpa<25">
                       <el-tag type="primary">{{ afSherpa.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="afSherpa<50">
                       <el-tag type="success">{{ afSherpa.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="afSherpa<75">
                       <el-tag type="warning">{{ afSherpa.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else>
                       <el-tag type="danger">{{ afSherpa.toFixed(2) }}</el-tag>
                    </span>
                  </template>
                </el-table-column>
                <el-table-column prop="afTajik" sortable label="Tajik(%)" width="130">
                  <template slot-scope="{ row: {afTajik} }">
                    <span v-if="afTajik<25">
                       <el-tag type="primary">{{ afTajik.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="afTajik<50">
                       <el-tag type="success">{{ afTajik.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="afTajik<75">
                       <el-tag type="warning">{{ afTajik.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else>
                       <el-tag type="danger">{{ afTajik.toFixed(2) }}</el-tag>
                    </span>
                  </template>
                </el-table-column>
                <el-table-column prop="afTib" sortable label="Tibetan(%)" width="130">
                  <template slot-scope="{ row: {afTib} }">
                    <span v-if="afTib<25">
                       <el-tag type="primary">{{ afTib.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="afTib<50">
                       <el-tag type="success">{{ afTib.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="afTib<75">
                       <el-tag type="warning">{{ afTib.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else>
                       <el-tag type="danger">{{ afTib.toFixed(2) }}</el-tag>
                    </span>
                  </template>
                </el-table-column>
                <el-table-column prop="afWakhan" sortable label="Wakhan(%)" width="150">
                  <template slot-scope="{ row: {afWakhan} }">
                    <span v-if="afWakhan<25">
                       <el-tag type="primary">{{ afWakhan.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="afWakhan<50">
                       <el-tag type="success">{{ afWakhan.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else-if="afWakhan<75">
                       <el-tag type="warning">{{ afWakhan.toFixed(2) }}</el-tag>
                    </span>
                    <span v-else>
                       <el-tag type="danger">{{ afWakhan.toFixed(2) }}</el-tag>
                    </span>
                  </template>
                </el-table-column>
              </el-table>
<!--              -->
<!--              <el-table-->
<!--                  :data="snvList"-->
<!--                  stripe style="width: 100%"-->
<!--                  :header-cell-style="{background:'#365791',color:'#ffffff'}"-->
<!--                  @selection-change="handleSelectionChange">-->
<!--                >-->
                <!--          开始每一列的参数设置，格式设置-->

                <el-table-column
                    fixed
                    prop="id"
                    label="SV ID"
                    width="190"
                    align="center"
                >
                  <template slot-scope="{ row: {id} }">
                    <a style="font-size: 13px;color: #348afc;">
                      {{ id ? id : 'NA' }}
                    </a>
                    <!--                    </router-link>-->
                  </template>
                </el-table-column>
                <el-table-column
                    prop="chr"
                    label="Chromosome"
                    width="130"
                    align="center"
                >
                  <template slot-scope="{ row: {chr} }">
            <span :class="{ notavailable: !chr }">
              {{ chr ? chr : 'NA' }}
            </span>
                  </template>
                </el-table-column>
                <el-table-column
                    prop="start"
                    label="Start"
                    width="110"
                    align="center"
                >
                  <template slot-scope="{ row: {start} }">
            <span :class="{ notavailable: !start }">
              {{ start ? start : 'NA' }}
            </span>
                  </template>
                </el-table-column>
                <el-table-column
                    prop="end"
                    label="End"
                    width="110"
                    align="center"
                >
                  <template slot-scope="{ row: {end} }">
            <span :class="{ notavailable: !end }">
              {{ end ? end : 'NA' }}
            </span>
                  </template>
                </el-table-column>
                <el-table-column
                    prop="svType"
                    label="SV Type"
                    width="120"
                    align="center"
                >
                  <template slot-scope="{ row: {svType} }">
                    <el-tag
                        effect="dark"
                        :type="reputeType[svType]"
                        disable-transitions> {{ svType }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column
                    prop="length"
                    label="Length"
                    width="110"
                    align="center"
                />
                <el-table-column
                    prop="count"
                    label="Count"
                    width="110"
                    align="center"
                />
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
                <!--                EXPORT THE CURRENT PAGE-->
                EXPORT SELECTED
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
import {chrOptions, geneData, svList, selectOptions, snvList} from '@/utils/geneConstant'
import {getSNVListNew, getSVListNew} from "@/api/query";
import {exportArrayToExcel} from "@/utils/export";
import XLSX from "xlsx";
import FileSaver from "file-saver";

export default {

  // eslint-disable-next-line vue/no-unused-components
  components: {HeaderTitle, chrOptions, geneData, selectOptions, svList,},
  data() {
    return {
      tableLoading: false, // 控制加载动画显示
      // aqHome:this.$route.params.ruleInputs,
      reputeType: {
        'CNV': 'primary',
        'INS': 'success',
        'DEL': 'warning',
        // 'DUP':'info',
        'DUP': 'danger',

      },
      multipleSelection: [],
      repute2Type: {
        CNVnator: 'primary',
        BreakDancer: 'success',
        Lumpy: 'danger',
        Manta: 'warning',

        // 'DUP':'info',

      },
      svList,
      snvList,
      // svListNew,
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
        "rsid":"",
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
    this.getSNVList(this.aq)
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
      this.getSNVList()
    },
    //页码的改变，会用到
    handleCurrentChange(val) {
      this.paginationParams.page = val
      this.getSNVList()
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
      this.aq.start = this.ruleInputs.start.trim();
      this.aq.end = this.ruleInputs.end.trim();
      this.aq.gene = this.ruleInputs.inputGene;
      this.aq.chr = this.ruleInputs.valueChr;
      this.aq.svType = this.ruleInputs.svType;
      this.aq.method = this.ruleInputs.method;
      this.aq.rsId = this.ruleInputs.rsId; // ✅ 加这一句

      console.log('----- SNVList query is ', this.aq);
      this.getSNVList(this.aq);
    },


    onSubmit() {
      console.log('submit!');
    },
    //勾选☑️的逻辑
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },

    async getSNVList(query) {
      this.tableLoading = true // 开始加载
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
      console.log('SNVList query is ', params)
      await getSNVListNew(params)
          .then((response) => {
            const {data, total, page, size} = response.data
            console.log('====== getSNVListNew response.data is ', data)
            this.snvList = response.data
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
