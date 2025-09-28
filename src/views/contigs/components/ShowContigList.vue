<template>
  <div class="table-container">
    <header-title
        text="Non-Reference Sequence Search"
        path="/userGuide"
    />
    <div class="table-main">
      <el-table
          v-loading="tableLoading"
          :data="geneList"
          style="width: 100%"
          :header-cell-style="{background:'rgb(245,247,250)',color:'#606266'}"
          @selection-change="handleSelectionChange"
          size="small"
          :max-height="'600px'"
          border
          highlight-current-row
          fit
      >
        <!-- 固定前四列 -->
        <el-table-column
            type="selection"
            width="45"
            fixed="left">
        </el-table-column>
        <el-table-column
            prop="chr"
            label="Chromosome"
            width="110"
            fixed="left"
        >
          <template slot-scope="{ row: {chr} }">
            <span :class="{ notavailable: !chr }">
              chr{{ chr ? chr : 'NA' }}
            </span>
          </template>
        </el-table-column>
        <el-table-column
            prop="start"
            label="Start"
            width="100"
            align="left"
            fixed="left">
          <template slot-scope="{ row: {start} }">
            <span :class="{ notavailable: !start }">
              {{ start ? start : 'NA' }}
            </span>
          </template>
        </el-table-column>
        <el-table-column
            prop="end"
            label="End"
            width="100"
            align="left"
            fixed="left">
          <template slot-scope="{ row: {end} }">
            <span :class="{ notavailable: !end }">
              {{ end ? end : 'NA' }}
            </span>
          </template>
        </el-table-column>
        
        <!-- 后面的列正常显示，可以滚动 -->
        <el-table-column
            prop="category"
            label="Category"
            width="100"
            align="left">
          <template slot-scope="{ row: {category} }">
            <el-tag
                effect="dark"
                :type="reputeType1[category]">
              {{ category }}
            </el-tag>
          </template>
        </el-table-column>

        <el-table-column
            prop="length"
            label="Length"
            width="80"
            align="left"/>

        <el-table-column
            prop="strand"
            label="Strand"
            width="70"
            align="left"/>
        <el-table-column
            prop="cds"
            label="CDS"
            width="90"
            align="left">
        </el-table-column>

        <el-table-column
            prop="gene"
            label="Gene"
            width="200"
            align="left"
            empty-text="Not Available">
          <template slot-scope="{ row: {gene} }">
            <span v-for="(item,index) in (gene|| '').split(';')">
              <span v-if="index!==(gene|| '').split(';').length-1">
                <router-link type="primary"
                             :to="{name:'toGeneAnnotation',params:{gene:item}}"
                             :class="{ notavailable: !item }">
                  {{ item ? item : 'NA' }}
                </router-link>
                ;
              </span>
              <span v-else-if="gene==='NA'">
                <router-link type="primary"
                             :to="{name:'toGeneAnnotation',params:{gene:item}}"
                             :class="{ notavailable: !item }"
                >
                  {{ item ? item : 'NA' }}
                </router-link>
              </span>
              <span v-else>
                <router-link type="primary"
                             :to="{name:'toGeneAnnotation',params:{gene:item}}"
                             :class="{ notavailable: !item }"
                >
                  {{ item ? item : 'NA' }}
                </router-link>
              </span>
            </span>
          </template>
        </el-table-column>
        <el-table-column
            prop="altitude"
            label="Altitude(m)"
            width="100"
            align="left"/>
        <el-table-column
            prop="population"
            label="Population"
            width="110"
            align="left"
        >
          <template slot-scope="{ row: {population} }">
            <el-tag
                effect="light"
                :type="reputeType_pop[population]"
            >
              {{ population }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
            prop="annotation"
            label="Annotation"
            align="left"
            width="380">
          <template slot-scope="{ row: {annotation} }">
            <span v-for="(item,index) in (annotation|| '').split('/')">
              <el-tag
                  effect="plain"
                  type="primary">
                      <span v-for="(item1,index) in (item|| '').split(',')">
                        <span v-if="index!==(item|| '').split(',').length-1">
                          <a>{{ item1 }}</a>
                          -
                     </span>
              <span v-else>
                    <a>{{ item1 }}</a>
              </span>
              </span>
              </el-tag>
              </span>
          </template>
        </el-table-column>

        <el-table-column
            prop="eoriNumber"
            label="Exon Number"
            align="left"
            width="200">
          <template slot-scope="{ row: {eoriNumber} }">
            <span v-for="(item,index) in (eoriNumber|| '').split('/')">
              <el-tag
                  effect="plain"
                  type="success">
                      <span v-for="(item1,index) in (item|| '').split(',')">
                        <span v-if="index!==(item|| '').split(',').length-1">
                          <a>{{ item1 }}</a>
                          -
                     </span>
              <span v-else>
                    <a>{{ item1 }}</a>
              </span>
              </span>
              </el-tag>
              </span>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div class="table-footer">
      <el-button
          style="font-weight:600;font-size:0.5rem;letter-spacing:2px"
          size="medium"
          @click="exportTable"
      >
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
    </div>
  </div>
</template>

<script>
import HeaderTitle from '@/components/HeaderTitle'
import {chrOptions, geneData, geneList, selectOptions} from '@/utils/geneConstant'
import {getContigListNew} from "@/api/query";
import {exportArrayToExcel} from "@/utils/export";
import XLSX from "xlsx";
import FileSaver from "file-saver";

export default {
  // eslint-disable-next-line vue/no-unused-components
  components: {HeaderTitle, chrOptions, geneData, selectOptions, geneList},
  data() {
    return {
      tableLoading: true,
      geneList,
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
      valueChr: '',
      aq: {
        gene: "",
        chr: "",
        calcStart: "",
        calcEnd: "",
        population: "",
        annotation: "",
        altitude: "",
        category: "",
        eorINumberSort: 0,
      },
      ruleInputs: {
        valueChr: '',
        inputStart: '',
        inputEnd: '',
        inputGene: '',
        inputPopulation: '',
        eorINumberSort: '0',//0：不排序，1：有大到小排序，2：由小到大排序
        inoutAnnotation: '',
        inputCategory: '',
        inputAltitude: "",
      },
      reputeType: {
        'Intron': 'primary',
        'Promoter ': 'warning',
        'Distal Intergenic': 'success',
        'Promoter2kb': 'warning',
        'Promoter3kb': 'info',
        'Promoter1kb': 'danger',
      },
      reputeType1: {
        'REP': 'success',
        'LEP': 'warning',
      },
      reputeType_pop: {
        'Tibetan': 'success',
        'Deng': 'warning',
        'Luoba': 'warning',
        'Monba': 'info',
        'Sherpa': 'danger',
        'Gongbo': 'success',
        'Tajik': 'warning',
        'Kashmiri': 'warning',
        'Wakhi': 'info',
        'Balti': 'danger',
      },
      aqHome: {
        valueChr: '',
        inputStart: '',
        inputEnd: '',
        inputGene: ''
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
  beforeDestroy() {
    this.$bus.$off('searchContigsList')
  },
  created() {
    this.$bus.$on('searchContigsList', data => {
      console.log("---after----SideFilter Contigs query is ")
      console.log(data)
      this.aq = data.data
      console.log("---before----调用 this.getContigList() ", this.aq)
      this.getContigList()
      console.log("---after----调用 this.getContigList() ")

    })
    console.log("===after----SideFilter Contigs query is ", this.$route.params)
    if (this.$route.params !== undefined) {
      this.aq.calcStart = this.$route.params.inputStart
      this.aq.calcEnd = this.$route.params.inputEnd
      this.aq.gene = this.$route.params.inputGene
      this.aq.chr = this.$route.params.valueChr
    }
    console.log('HometoSearch params is---------- ', this.$route.params);
    this.getContigList(this.aq)
  },

  methods: {
    exportTable() {
      if (this.multipleSelection.length === 0) {
        this.$message({
          message: 'please select at least one data to export',
          type: 'warning'
        })
        return
      } else {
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

    handleSizeChange(val) {
      this.paginationParams.size = val
      this.getContigList()
    },
    handleCurrentChange(val) {
      this.paginationParams.page = val
      this.getContigList()
    },
    handleSearch() {
      this.aq.calcStart = this.ruleInputs.inputStart.trim()
      this.aq.calcEnd = this.ruleInputs.inputEnd.trim()
      this.aq.gene = this.ruleInputs.inputGene
      this.aq.chr = this.ruleInputs.valueChr
      this.aq.population = this.ruleInputs.inputPopulation
      this.aq.annotation = this.ruleInputs.inoutAnnotation
      this.aq.altitude = this.ruleInputs.inputAltitude
      this.aq.category = this.ruleInputs.inputCategory
      this.aq.eorINumberSort = this.ruleInputs.eorINumberSort
      console.log('Gene_Page ContigList query is ', this.aq)
      this.getContigList(this.aq)
    },

    //勾选☑️的逻辑
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },

    async getContigList(query) {
      console.log("---进入----调用 this.getContigList() ", this.aq)
      console.log('paginationParams is ', this.paginationParams)
      query = {
        ...this.aq,
        ...this.paginationParams
      }
      const params = query;
      console.log('ContigList query is ', params)
      await getContigListNew(params)
          .then((response) => {
            const {data, total, page, size} = response.data
            console.log('genePage ContigList response.data is ', data)
            this.geneList = response.data
            this.paginationParams.total = response.total
            this.paginationParams.page = response.page
            this.paginationParams.size = response.size
            this.tableLoading = false
          })
          .catch((error) => {
            console.log(error)
            this.tableLoading = false
          })
    }
  }
}
</script>


<style lang="scss" scoped>
@import '@/scss/index.scss';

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

.cover-color {
  background: #73aeea; /* fallback for old browsers */
  background: -webkit-linear-gradient(to top, #20386e, #73aeea, #20386e); /* Chrome 10-25, Safari 5.1-6 */
  background: linear-gradient(to top, #20386e, #73aeea, #20386e); /* W3C, IE 10+/ Edge, Firefox 16+, Chrome 26+, Opera 12+, Safari 7+ */
}

p {
  color: #606266;
}

.right {
  /* padding: 20px 60px 0; */
  height: calc(100vh - 56px);
  width: 100%;
  overflow-x: auto;
}

.containerContigs {
  width: 100%;
  min-width: 1200px;
}

.mainContigs {
  display: flex; /*Flex布局*/
  display: -webkit-flex; /* Safari */
}

.table-container {
  height: calc(100vh - 56px - 60px);
  padding: 10px 10px;

  > .table-main {
    min-height: 600px;

    > .el-table {
      color: #303133 !important;
      // font-weight: bold;
    }
  }

  > .table-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 20px;
  }
}

</style>
