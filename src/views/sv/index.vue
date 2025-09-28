<template>
  <div style="max-width: 1300px; margin: 0 auto;">
    <div style="padding:10px 10px">
      <div style="background-color: rgba(9,137,241,0.03);">
        <div style="margin-top: 20px;">
          <!--    可以跳转help界面的蓝条-->
          <header-title
              text="SV Search"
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
            <el-form-item>
              <el-input
                  size="large"
                  placeholder="SV Type"
                  v-model="ruleInputs.svType"
                  style="width: 200px;margin-right:0;color: #1D4193">
              </el-input>
            </el-form-item>
            <!--            <el-form-item>-->
            <!--              <el-input-->
            <!--                  size="large"-->
            <!--                  placeholder="Method"-->
            <!--                  v-model="ruleInputs.method"-->
            <!--                  style="width: 200px;margin-right:0;color: #1D4193">-->
            <!--              </el-input>-->
            <!--            </el-form-item>-->
            <el-form-item>
              <el-input
                  size="large"
                  placeholder="Gene"
                  v-model="ruleInputs.gene"
                  style="width: 200px;margin-right:0;color: #1D4193">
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
              <el-table
                  :data="svList"
                  stripe style="width: 100%"
                  :max-height="'920px'"
                  :header-cell-style="{background:'#365791',color:'#ffffff'}"
                  @selection-change="handleSelectionChange">
                >
                <!--          开始每一列的参数设置，格式设置-->
                <el-table-column
                    type="selection"
                    width="45">
                </el-table-column>
                <el-table-column
                    fixed
                    prop="id"
                    label="SV ID"
                    width="190"
                    align="center"
                >
                  <template slot-scope="{ row: {id} }">
                    <!--                                        <router-link type="primary"-->
                    <!--                                                     :to="{name:'toGeneDetail',params:{svId:id}}"-->
                    <!--                                                     :class="{ notavailable: !id }"-->
                    <!--                                                     style="text-decoration: none"-->
                    <!--                                        >-->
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
                    prop="gene"
                    label="Gene"
                    width="110"
                    align="left"
                    empty-text="Not Available">
                  <template slot-scope="{ row: {gene} }">
            <span v-for="(item,index) in (gene|| '').split(',')">
              <span v-if="index!==(gene|| '').split(',').length-1">
                <router-link type="primary"
                             :to="{name:'toGeneAnnotation',params:{gene:item}}"
                             :class="{ notavailable: !item }">
                  {{ item ? item : 'NA' }}
                </router-link>
                ;
              </span>
                   <span v-else-if="gene==='-'">
                  {{ item }}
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
                    prop="count"
                    label="Count"
                    width="110"
                    align="center"
                />
                <!--                上次建议检出方法信息没有必要展示，这次直接先注释掉，20250521-->
                <!--                <el-table-column-->
                <!--                    prop="method"-->
                <!--                    label="Method"-->
                <!--                    width="120"-->
                <!--                    align="center"-->
                <!--                >-->
                <!--                  <template slot-scope="{ row: {method} }">-->
                <!--                    <el-tag-->
                <!--                        v-for="item in method.split(',')"-->
                <!--                        v-bind:key="item"-->
                <!--                        :type="repute2Type[item]"-->
                <!--                    >-->
                <!--                      {{ item }}-->
                <!--                    </el-tag>-->
                <!--                  </template>-->
                <!--                </el-table-column>-->
                <!--                <el-table-column-->
                <!--                    prop="strand"-->
                <!--                    label="Strand"-->
                <!--                    align="center"-->
                <!--                />-->
                <!--                <el-table-column-->
                <!--                    prop="platform"-->
                <!--                    label="Platform"-->
                <!--                    width="110"-->
                <!--                    align="center"-->
                <!--                />-->

                <el-table-column
                    prop="alleleFrequencyTotal"
                    label="Frequency(%)"
                    width="130">
                  <template slot-scope="{ row: {alleleFrequencyTotal} }">
                    <span v-if="alleleFrequencyTotal<25">
                       <el-tag
                           effect="plain"
                           type="primary">
                         {{ alleleFrequencyTotal.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="alleleFrequencyTotal<50">
                       <el-tag
                           effect="plain"
                           type="success">
                         {{ alleleFrequencyTotal.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="alleleFrequencyTotal<75">
                       <el-tag
                           effect="plain"
                           type="warning">
                         {{ alleleFrequencyTotal.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else>
                       <el-tag
                           effect="plain"
                           type="danger">
                         {{ alleleFrequencyTotal.toFixed(2) }}
                       </el-tag>
                    </span>
                  </template>
                </el-table-column>
                <!--        :render-header="renderheader"-->
                <!--                sortable-->
                <el-table-column
                    prop="afTibetan"
                    label="Tibetan(%)"
                    width="120">
                  <template slot-scope="{ row: {afTibetan} }">
                    <span v-if="afTibetan<25">
                       <el-tag
                           effect="plain"
                           type="primary">
                         {{ afTibetan.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="afTibetan<50">
                       <el-tag
                           effect="plain"
                           type="success">
                         {{ afTibetan.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="afTibetan<75">
                       <el-tag
                           effect="plain"
                           type="warning">
                         {{ afTibetan.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else>
                       <el-tag
                           effect="plain"
                           type="danger">
                         {{ afTibetan.toFixed(2) }}
                       </el-tag>
                    </span>
                  </template>
                </el-table-column>

                <el-table-column
                    prop="afBalti"
                    label="Balti(%)"
                    width="120">
                  <template slot-scope="{ row: {afBalti} }">
                    <span v-if="afBalti<25">
                       <el-tag
                           effect="plain"
                           type="primary">
                         {{ afBalti.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="afBalti<50">
                       <el-tag
                           effect="plain"
                           type="success">
                         {{ afBalti.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="afBalti<75">
                       <el-tag
                           effect="plain"
                           type="warning">
                         {{ afBalti.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else>
                       <el-tag
                           effect="plain"
                           type="danger">
                         {{ afBalti.toFixed(2) }}
                       </el-tag>
                    </span>
                  </template>
                </el-table-column>

                <el-table-column
                    prop="afDeng"
                    label="Deng(%)"
                    width="120">
                  <template slot-scope="{ row: {afDeng} }">
                    <span v-if="afDeng<25">
                       <el-tag
                           effect="plain"
                           type="primary">
                         {{ afDeng.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="afDeng<50">
                       <el-tag
                           effect="plain"
                           type="success">
                         {{ afDeng.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="afDeng<75">
                       <el-tag
                           effect="plain"
                           type="warning">
                         {{ afDeng.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else>
                       <el-tag
                           effect="plain"
                           type="danger">
                         {{ afDeng.toFixed(2) }}
                       </el-tag>
                    </span>
                  </template>
                </el-table-column>

                <el-table-column
                    prop="afGongbo"
                    label="Gongbo(%)"
                    width="120">
                  <template slot-scope="{ row: {afGongbo} }">
                    <span v-if="afGongbo<25">
                       <el-tag
                           effect="plain"
                           type="primary">
                         {{ afGongbo.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="afGongbo<50">
                       <el-tag
                           effect="plain"
                           type="success">
                         {{ afGongbo.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="afGongbo<75">
                       <el-tag
                           effect="plain"
                           type="warning">
                         {{ afGongbo.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else>
                       <el-tag
                           effect="plain"
                           type="danger">
                         {{ afGongbo.toFixed(2) }}
                       </el-tag>
                    </span>
                  </template>
                </el-table-column>

                <el-table-column
                    prop="afLuhba"
                    label="Luoba(%)"
                    width="120">
                  <template slot-scope="{ row: {afLuhba} }">
                    <span v-if="afLuhba<25">
                       <el-tag
                           effect="plain"
                           type="primary">
                         {{ afLuhba.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="afLuhba<50">
                       <el-tag
                           effect="plain"
                           type="success">
                         {{ afLuhba.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="afLuhba<75">
                       <el-tag
                           effect="plain"
                           type="warning">
                         {{ afLuhba.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else>
                       <el-tag
                           effect="plain"
                           type="danger">
                         {{ afLuhba.toFixed(2) }}
                       </el-tag>
                    </span>
                  </template>
                </el-table-column>

                <el-table-column
                    prop="afMonba"
                    label="Monba(%)"
                    width="120">
                  <template slot-scope="{ row: {afMonba} }">
                    <span v-if="afMonba<25">
                       <el-tag
                           effect="plain"
                           type="primary">
                         {{ afMonba.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="afMonba<50">
                       <el-tag
                           effect="plain"
                           type="success">
                         {{ afMonba.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="afMonba<75">
                       <el-tag
                           effect="plain"
                           type="warning">
                         {{ afMonba.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else>
                       <el-tag
                           effect="plain"
                           type="danger">
                         {{ afMonba.toFixed(2) }}
                       </el-tag>
                    </span>
                  </template>
                </el-table-column>

                <el-table-column
                    prop="afWakhan"
                    label="Wakhan(%)"
                    width="120">
                  <template slot-scope="{ row: {afWakhan} }">
                    <span v-if="afWakhan<25">
                       <el-tag
                           effect="plain"
                           type="primary">
                         {{ afWakhan.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="afWakhan<50">
                       <el-tag
                           effect="plain"
                           type="success">
                         {{ afWakhan.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="afWakhan<75">
                       <el-tag
                           effect="plain"
                           type="warning">
                         {{ afWakhan.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else>
                       <el-tag
                           effect="plain"
                           type="danger">
                         {{ afWakhan.toFixed(2) }}
                       </el-tag>
                    </span>
                  </template>
                </el-table-column>

                <el-table-column
                    prop="afSherpa"
                    label="Sherpa(%)"
                    width="120">
                  <template slot-scope="{ row: {afSherpa} }">
                    <span v-if="afSherpa<25">
                       <el-tag
                           effect="plain"
                           type="primary">
                         {{ afSherpa.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="afSherpa<50">
                       <el-tag
                           effect="plain"
                           type="success">
                         {{ afSherpa.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="afSherpa<75">
                       <el-tag
                           effect="plain"
                           type="warning">
                         {{ afSherpa.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else>
                       <el-tag
                           effect="plain"
                           type="danger">
                         {{ afSherpa.toFixed(2) }}
                       </el-tag>
                    </span>
                  </template>
                </el-table-column>

                <el-table-column
                    prop="afTajik"
                    label="Tajik(%)"
                    width="120">
                  <template slot-scope="{ row: {afTajik} }">
                    <span v-if="afTajik<25">
                       <el-tag
                           effect="plain"
                           type="primary">
                         {{ afTajik.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="afTajik<50">
                       <el-tag
                           effect="plain"
                           type="success">
                         {{ afTajik.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="afTajik<75">
                       <el-tag
                           effect="plain"
                           type="warning">
                         {{ afTajik.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else>
                       <el-tag
                           effect="plain"
                           type="danger">
                         {{ afTajik.toFixed(2) }}
                       </el-tag>
                    </span>
                  </template>
                </el-table-column>
                <!--                sortable-->
                <el-table-column
                    prop="afKashmiri"
                    label="Kashmiri(%)"
                    width="120">
                  <template slot-scope="{ row: {afKashmiri} }">
                    <span v-if="afKashmiri<25">
                       <el-tag
                           effect="plain"
                           type="primary">
                         {{ afKashmiri.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="afKashmiri<50">
                       <el-tag
                           effect="plain"
                           type="success">
                         {{ afKashmiri.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="afKashmiri<75">
                       <el-tag
                           effect="plain"
                           type="warning">
                         {{ afKashmiri.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else>
                       <el-tag
                           effect="plain"
                           type="danger">
                         {{ afKashmiri.toFixed(2) }}
                       </el-tag>
                    </span>
                  </template>
                </el-table-column>
                <el-table-column
                    prop="af1001tib"
                    label="Low Depth Tibetan(%)"
                    width="200">
                  <template slot-scope="{ row: {af1001tib} }">
                    <span v-if="af1001tib<25">
                       <el-tag
                           effect="plain"
                           type="primary">
                         {{ af1001tib.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="af1001tib<50">
                       <el-tag
                           effect="plain"
                           type="success">
                         {{ af1001tib.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else-if="af1001tib<75">
                       <el-tag
                           effect="plain"
                           type="warning">
                         {{ af1001tib.toFixed(2) }}
                       </el-tag>
                    </span>
                    <span v-else>
                       <el-tag
                           effect="plain"
                           type="danger">
                         {{ af1001tib.toFixed(2) }}
                       </el-tag>
                    </span>
                  </template>
                </el-table-column>

                <el-table-column
                    prop="altitudeMax"
                    label="Altitude Max"
                    width="130"
                    align="center"
                />
                <el-table-column
                    prop="altitudeMini"
                    label="Altitude Mini"
                    width="130"
                    align="center"
                />
                <el-table-column
                    prop="altitudeMedian"
                    label="Altitude Median"
                    width="140"
                    align="center"
                />
                <el-table-column
                    prop="altitudeAverage"
                    label="Altitude Average"
                    width="150"
                    align="center"
                />
                <el-table-column
                    prop="sequence"
                    label="Sequence"
                    width="350"/>
              </el-table>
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
import {chrOptions, geneData, svList, selectOptions} from '@/utils/geneConstant'
import {getSVListNew} from "@/api/query";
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
      svList,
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
      multipleSelection: [],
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
    this.getSVList(this.aq)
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
    //每页数据量的改变，会用到
    handleSizeChange(val) {
      this.paginationParams.size = val
      this.getSVList()
    },
    //页码的改变，会用到
    handleCurrentChange(val) {
      this.paginationParams.page = val
      this.getSVList()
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
      this.aq.start = this.ruleInputs.start.trim(),
          this.aq.end = this.ruleInputs.end.trim(),
          this.aq.gene = this.ruleInputs.gene,
          this.aq.chr = this.ruleInputs.valueChr,
          this.aq.svType = this.ruleInputs.svType,
          this.aq.method = this.ruleInputs.method,
          // 将处理好的搜索参数传递到兄弟组件AlleleList
          console.log('----- SVList query is ', this.aq),
          this.getSVList(this.aq)
    },


    onSubmit() {
      console.log('submit!');
    },
    //勾选☑️的逻辑
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },

    async getSVList(query) {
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
      console.log('SVList query is ', params)
      await getSVListNew(params)
          .then((response) => {
            const {data, total, page, size} = response.data
            console.log('====== getSVListNew response.data is ', data)
            this.svList = response.data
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
