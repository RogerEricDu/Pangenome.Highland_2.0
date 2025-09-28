<template>
  <div style="max-width: 1300px; margin: 0 auto;background-color: rgba(9,137,241,0.03);">
    <div style="padding:10px 10px;">
      <div style="display:flex;justify-content:space-between;margin-bottom: 5px;margin-top: 0;">
        <!--      雪山图-->
        <img data-aos="fade-right" src="@/assets/img/ha1.png" style="width:100%;height:300px;border-radius: 3px;">
      </div>
      <div>
        <div style="margin-top: 20px;">
          <header-title
              text="Genes Search"
              path="/userGuide"
          />
          <p style="margin-top: 20px;color: rgba(29,65,147,0.74)">
            Please enter search criteria to search for genes in Pangenome.Highland
          </p>

          <el-form
              ref="ruleInputs"
              :model="ruleInputs"
              :inline="true"
              class="demo-form-inline"
              style="margin-left: 0"
          >
            <!--      :rules="rules"-->

            <!--      染色体选择器-->
            <el-form-item>
              <el-select
                  size="large"
                  v-model="ruleInputs.chr"
                  clearable placeholder="select chr" style="width: 200px;">
                <el-option
                    v-for="item1 in chrOptionsNew"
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
                  v-model="ruleInputs.start"
                  style="width: 200px;margin-right:0;color: #1D4193">
              </el-input>
            </el-form-item>
            <el-form-item>
              <a style="color:#a6a4a4;">——</a>
              <el-input
                  size="large"
                  placeholder="end position"
                  v-model="ruleInputs.end"
                  style="width: 200px;margin-left: 5px;margin-right: 10px">
              </el-input>
            </el-form-item>
            <el-form-item>
              <el-input
                  size="large"
                  placeholder="gene"
                  v-model="ruleInputs.geneSymbol"
                  style="width: 200px;margin-left: 5px;margin-right: 10px">
              </el-input>
            </el-form-item>
            <el-form-item>
              <el-input
                  size="large"
                  placeholder="tissue specificity"
                  v-model="ruleInputs.tissueSpecificity"
                  style="width: 200px;margin-left: 5px;margin-right: 10px">
              </el-input>
            </el-form-item>
            <el-form-item>
              <el-input
                  size="large"
                  placeholder="Population"
                  v-model="ruleInputs.population"
                  style="width: 200px;">
              </el-input>
            </el-form-item>
            <el-form-item>
              <el-input
                  size="large"
                  placeholder="Gene Type"
                  v-model="ruleInputs.geneType"
                  style="width: 200px;">
              </el-input>
            </el-form-item>
            <el-form-item>
              <el-input
                  size="large"
                  placeholder="Synonyms"
                  v-model="ruleInputs.synonyms"
                  style="width: 200px;">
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

          <div class="table-container">
            <div class="table-main">
              <el-table
                  :data="geneList"
                  size="mini"
                  stripe style="width: 100%"
                  :max-height="'800px'"
                  :header-cell-style="{background:'#365791',color:'#ffffff'}"
                  @selection-change="handleSelectionChange">
                >
                <el-table-column
                    type="selection"
                    width="45">
                </el-table-column>

                <el-table-column
                    fixed
                    prop="geneSymbol"
                    label="Gene"
                    width="90"
                    align="center"
                >
                  <template slot-scope="{ row: {geneSymbol} }">
                    <router-link type="primary"
                                 :to="{name:'toGeneAnnotation',params:{gene:geneSymbol}}"
                                 :class="{ notavailable: !geneSymbol }"
                                 style="text-decoration: none"
                    >
                      <a style="font-size: 13px;color: #348afc;">
                        {{ geneSymbol ? geneSymbol : 'NA' }}
                      </a>
                    </router-link>
                  </template>
                </el-table-column>

                <el-table-column
                    prop="geneType"
                    label="Gene Type"
                    width="130"
                    align="center"
                >
                  <template slot-scope="{ row: {geneType} }">
                    <el-tag
                        effect="dark"
                        :type="reputeType[geneType]"
                        disable-transitions> {{ geneType }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column
                    prop="chr"
                    label="Chromosome"
                    width="120"
                    align="center"
                >
                  <template slot-scope="{ row: {chr} }">
                    chr{{ chr }}
                  </template>
                </el-table-column>
                /
                <el-table-column
                    prop="start"
                    label="Start"
                    width="120"
                    align="center"
                />
                <el-table-column
                    prop="end"
                    label="End"
                    width="120"
                    align="center"
                />
                <el-table-column
                    prop="geneId"
                    label="Gene ID"
                    width="120"
                    align="center"
                >
                  <template slot-scope="{ row: {geneId} }">
                    <a class="detail_value_link"
                       style="font-size: 14px;color: #348afc;text-decoration: none"
                       :href=" 'https://www.ncbi.nlm.nih.gov/gene/'+ geneId">
                      {{ geneId }}
                    </a>
                  </template>

                </el-table-column>

                <el-table-column
                    prop="tissueSpecificity"
                    :label="'Tissue,Specificity'"
                    width="180"
                    align="center"
                    :render-header="renderheader"
                >
                  <!--                  20250521增加遍历逻辑-->
                  <template slot-scope="{ row: {tissueSpecificity} }">
            <span v-for="(item,index) in (tissueSpecificity|| '').split(';')">
<!--              遍历;分割的每一组-->
              <span v-if="item==='-'">
                <a style="color: #93959a">
                   --
                </a>
                      </span>
              <span v-else>
                <el-tag
                    effect="plain"
                    :type="reputeTypeTissue[item]"
                >
                    <a>{{ item }}</a>
              </el-tag>
              </span>
              </span>
                  </template>

                </el-table-column>
                <el-table-column
                    prop="svCount"
                    label="SV Count"
                    :show-overflow-tooltip="true"
                    :render-header="renderheaderSV"
                    width="130"
                    align="center"
                >
                  <template slot-scope="{ row: {svCount} }">
                    {{ svCount }}
                  </template>
                </el-table-column>

                <el-table-column
                    prop="contigCount"
                    label="Contig Count"
                    :render-header="renderheaderContig"
                    width="140"
                    align="center"
                />
                <el-table-column
                    prop="countPopulation"
                    label="Population Count"
                    :render-header="renderheaderPopulation"
                    width="165"
                    align="center"
                />

                <el-table-column
                    prop="synonyms"
                    label="Synonyms"
                    width="400"
                    align="center">
                  <template slot-scope="{ row: {synonyms} }">
                    <span v-if="synonyms==='-'">
                      <a style="color: #93959a">--</a>
                      </span>
                    <span v-else>
                    <a>
<!--                       style="font-size: 12px"-->
                      {{ synonyms }}
                    </a>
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
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import HeaderTitle from '@/components/HeaderTitle'
import {chrOptions, chrOptionsNew, geneData, geneList, selectOptions} from '@/utils/geneConstant'
import {getGeneListNew} from "@/api/query";
import {exportArrayToExcel} from "@/utils/export";
import XLSX from 'xlsx';
import FileSaver from 'file-saver';

export default {

  // eslint-disable-next-line vue/no-unused-components
  components: {HeaderTitle, chrOptionsNew, chrOptions, geneData, selectOptions, geneList},
  data() {
    return {
      geneList,
      geneDataUse: [],
      chrOptions,
      chrOptionsNew,
      geneData,
      selectOptions,
      formInline: {
        user: '',
        region: ''
      },
      reputeType: {
        'scRNA': 'primary',
        'pseudo': 'success',
        'ncRNA': 'warning',
        'snRNA': 'info',
        'protein-coding': 'danger',
        'rRNA': 'primary',
        'snoRNA': 'success',
        'None': 'warning',
      },
      reputeTypeTissue:
          {
            'blood': 'warning',
            'testis': 'success',
            'thymus': 'primary',
            'brain': 'info',
            'lymph_node': 'danger',
            'muscle': 'warning',
            'larynx': 'success',
            'bladder': 'primary',
            'kidney': 'info',
            'eye': 'danger',
            'cervix': 'warning',
            'peripheral_nervous_system': 'success',
            'liver': 'primary',
            'prostate': 'info',
            'tongue': 'danger',
            'heart': 'warning',
            'colon': 'success',
            'placenta': 'primary',
            'lung': 'info',
            'small_intestine': 'danger',
            'stomach': 'warning',
            'spleen': 'success',
            'bone_marrow': 'primary',
            'bone': 'info',
            'skin': 'danger',
            'pancreas': 'warning',
            'mammary_gland': 'success',
            'ovary': 'primary',
            'soft_tissue': 'info',
            'None': 'danger',
          },
      inputStart: '',
      inputEnd: '',
      inputGene: '',
      valueChr: '',

      aq: {
        start: "",
        end: "",
        geneType: "",
        chr: "",
        geneSymbol: '',
        synonyms: '',
        population: '',
        tissueSpecificity: '',
        "isPaper": '',
        "orderBy": '',
        "isAsc": '',

      },
      ruleInputs: {
        start: "",
        end: "",
        geneType: "",
        chr: "",
        geneSymbol: '',
        synonyms: '',
        population: '',
        tissueSpecificity: '',
        "isPaper": '',
        "orderBy": '',
        "isAsc": '',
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
  created() {
    if (this.$route.params !== undefined) {
      this.aq.start = this.$route.params.start
      this.aq.end = this.$route.params.end
      this.aq.geneSymbol = this.$route.params.geneSymbol
      this.aq.chr = this.$route.params.chr
    }
    console.log('HometoSearch params is---------- ', this.$route.params);
    this.getGeneList(this.aq)
  },

  methods: {
    // 饿了么UI的表头函数渲染方式，这种方式和表头插槽方式有点类似
    // 也是把表头的数据文字分割成两块，然后将内容渲染到两个div中（div自动换行）
    renderHead(show, {
      column
    }) {
      return [
        column.label,
        show(
            'el-tooltip', {
              props: {
                content: '自然年累计数据，每年1月1日-今日',
                placement: 'top'
              }
            },
            [show('span', {
              class: {
                'el-icon-question': true
              }
            })]
        )
      ]
    },

    renderheader(h, {column, $index}) {
      // column.label,
      return h(
          "div",
          {}, [
            h("div", {}, column.label.split(",")[0]),
            h("div", {}, column.label.split(",")[1]),
          ],
      );
    },
    renderheaderSV(h, {column, $index}) {
      return [column.label, h(
          'el-tooltip',
          {
            props: {
              content: 'The number of high-altitude specific structural variants appearing near this gene',
              placement: 'top'
            },
          },
          [h('span', {class: {'el-icon-question': true}})]
      )]
    },
    renderheaderContig(h, {column, $index}) {
      return [column.label, h(
          'el-tooltip',
          {
            props: {
              content: 'The number of non-reference gene sequences that appear near this gene',
              placement: 'top'
            },
          },
          [h('span', {class: {'el-icon-question': true}})]
      )]
    },
    renderheaderPopulation(h, {column, $index}) {
      return [column.label, h(
          'el-tooltip',
          {
            props: {
              content: 'The number of populations with high-altitude specific structural variants/contigs appearing near this gene',
              placement: 'top'
            },
          },
          [h('span', {class: {'el-icon-question': true}})]
      )]
    },

    handleSizeChange(val) {
      this.paginationParams.size = val
      this.getGeneList()
    },
    handleCurrentChange(val) {
      this.paginationParams.page = val
      this.getGeneList()
    },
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
    handleSearch() {
      this.aq.start = this.ruleInputs.start
      this.aq.end = this.ruleInputs.end
      this.aq.geneSymbol = this.ruleInputs.geneSymbol
      this.aq.chr = this.ruleInputs.chr
      this.aq.synonyms = this.ruleInputs.synonyms
      this.aq.population = this.ruleInputs.population
      this.aq.tissueSpecificity = this.ruleInputs.tissueSpecificity
      this.aq.geneType = this.ruleInputs.geneType

      console.log('GeneList query is ', this.aq)
      this.getGeneList(this.aq)
    },

    //勾选☑️的逻辑
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },

    async getGeneList(query) {
      console.log('paginationParams is ', this.paginationParams)

      query = {
        ...this.aq,
        ...this.paginationParams
      }
      //设置前端传给后端的  json对象
      const params = query;

      console.log('ContigList query is ', params)
      await getGeneListNew(params)
          .then((response) => {
            const {data, total, page, size} = response.data

            console.log('genePage geneList response.data is ', data)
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

.detail_value_link {
  font-size: 12px;
  margin-left: 10px;
  //color: #427717;
  font-weight: 400;
  //text-decoration: none;
}

/*实现表格头数据换行*/
.el-table .cell {
  /*text-align: center;*/
  white-space: pre-line; /*保留换行符*/
}

</style>
