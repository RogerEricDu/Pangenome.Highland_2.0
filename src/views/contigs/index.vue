<template>
  <div>
    <div class="containerContigs">
      <div class="mainContigs">
        <SideFilter/>
        <div class="right">
          <ShowContigList/>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import HeaderTitle from '@/components/HeaderTitle'
import {chrOptions, geneData, geneList, selectOptions} from '@/utils/geneConstant'
import {getContigListNew} from "@/api/query";
import {exportArrayToExcel} from "@/utils/export";
import SideFilter from './components/SideFilter'
import ShowContigList from "@/views/contigs/components/ShowContigList.vue";


export default {
  // eslint-disable-next-line vue/no-unused-components
  components: {HeaderTitle, chrOptions, geneData, selectOptions, geneList, SideFilter, ShowContigList},
  data() {
    return {
      tableLoading: true,
      geneList,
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
      //表单中的数据
      aq: {
        gene: "",
        chr: "",
        calcStart: "",
        calcEnd: "",
        population: "",
        annotation: "",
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
        inputCategory: ''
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
      },
      defaultPaginationParams: {
        total: 0,
        page: 1,
        size: 20,
      }
    }
  },

  activated() {
    this.$bus.$on('searchContigsList', this.getContigList)
    console.log("---after----SideFilter Contigs query is ")
    console.log(this.paginationParams.page)
    // this.resizeTable()
    this.aq.calcStart = this.$route.params.calcStart
    this.aq.calcEnd = this.$route.params.calcEnd
    this.aq.chr = this.$route.params.chr
    this.aq.category = this.$route.params.category
    this.aq.population = this.$route.params.population
    this.aq.annotation = this.$route.params.annotation
    this.getContigList(this.aq)
  },
  beforeDestroy() {
    this.$bus.$off('searchContigsList')
  },
  created() {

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
      this.aq.category = this.ruleInputs.inputCategory
      this.aq.eorINumberSort = this.ruleInputs.eorINumberSort
      // 将处理好的搜索参数传递到兄弟组件
      console.log('Gene_Page ContigList query is ', this.aq),
          this.getContigList(this.aq)
    },

    async getContigList(query) {

      console.log('paginationParams is ', this.paginationParams)

      query = {
        ...this.aq,
        ...this.paginationParams
      }
      //设置前端传给后端的  json对象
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
