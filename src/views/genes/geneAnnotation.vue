<template>
  <div class="gene-container" style="max-width: 1300px; margin: 0 auto;">
    <el-form
        ref="ruleInputs"
        :model="aq"
        :inline="true"
        class="demo-form-inline"
        style="margin-left: 50px;margin-top: 50px;"
    >
      <el-form-item>
        <el-input
            size="large"
            placeholder="end position"
            v-model="aq.gene"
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
        >💡 Annotation
        </el-button>
      </el-form-item>
      <el-form-item style="margin-left: 20px;">
        DeepSeek V3 Model :
        <el-button
          type="primary"
          round
          @click="handleDeepseek"
          size="mini"
          style="height: 45px;width: 150px"
          >💡Gene Annotation
          </el-button>
          </el-form-item>
          <el-form-item>
          <el-button
          type="primary"
          round
          @click="handleDeepseekInfo"
          size="mini"
          style="height: 45px;width: 150px"
          >💡 INFO Message
        </el-button>
      </el-form-item>
    </el-form>

    <el-card class="box-card" style="margin-top: 20px; max-height: 800px; overflow: auto;">
        <h2>DeepSeek Annotation Result</h2>
      <pre>{{ deepseekByGene.data }}</pre>
    </el-card>
    <!-- 基因基本信息 -->
    <el-card class="gene-basic">
      <h2>{{ geneInfo.geneSymbol }} Basic Information</h2>
      <el-row :gutter="20">

        <el-col :span="8">
          <dl class="gene-info">
            <dt>Gene</dt>
            <dd>{{ geneInfo.geneSymbol }}</dd>
            <dt>Synonyms</dt>
            <dd>
              <span v-if="geneInfo.synonyms==='-'">
                <a style="color: #93959a;text-decoration: none;">
                   --
                </a>
                </span>
              <span v-else>
              <span v-for="(item,index) in (geneInfo.synonyms|| '').split('|')">
                         <el-tag effect="plain">{{ item }}</el-tag>
              </span>
              </span>

              <!--              {{ // geneInfo.synonyms  }}-->
            </dd>
            <dt>Gene Type</dt>
            <dd>{{ geneInfo.geneType }}</dd>
            <dt>Description</dt>
            <dd>{{ geneInfo.description }}</dd>
            <dt>Molecular Function Go</dt>
            <dd>
                    <span v-for="(item,index) in (geneInfo.molecularFunctionGo|| '').split(';')">
                      <span v-if="index!==(geneInfo.molecularFunctionGo|| '').split(';').length-1">
                        <a class="detail_value_link"
                           :href=" 'https://www.ebi.ac.uk/QuickGO/term/'+ item">
                          {{ item }}
                        </a>
                        ;
                      </span>
                       <span v-else-if="geneInfo.molecularFunctionGo==='-'">
                        <a style="color: #93959a;text-decoration: none;">
                   --
                </a>
                      </span>
                      <span v-else>
                        <a class="detail_value_link"
                           :href=" 'https://www.ebi.ac.uk/QuickGO/term/'+ item">
                          {{ item }}
                        </a>
                      </span>
                    </span>
              <!--              {{ geneInfo.biologicalProcessGo }}-->
            </dd>
            <dt>Biological Process Go</dt>
            <dd>
                    <span v-for="(item,index) in (geneInfo.biologicalProcessGo|| '').split(';')">
                      <span v-if="index!==(geneInfo.biologicalProcessGo|| '').split(';').length-1">
                        <a class="detail_value_link"
                           :href=" 'https://www.ebi.ac.uk/QuickGO/term/'+ item">
                          {{ item }}
                        </a>
                        ;
                      </span>
                       <span v-else-if="geneInfo.biologicalProcessGo==='-'">
                        <a style="color: #93959a;text-decoration: none;">
                   --
                </a>
                      </span>
                      <span v-else>
                        <a class="detail_value_link"
                           :href=" 'https://www.ebi.ac.uk/QuickGO/term/'+ item">
                          {{ item }}
                        </a>
                      </span>
                    </span>
              <!--              {{ geneInfo.biologicalProcessGo }}-->
            </dd>

          </dl>
        </el-col>
        <el-col :span="8">
          <dl class="gene-info">
            <dt>Chromosome</dt>
            <dd>{{ geneInfo.chr }}</dd>
            <dt>Location</dt>
            <dd>{{ geneInfo.start }}-{{ geneInfo.end }}</dd>
            <dt>Population</dt>
            <dd>
              <span v-for="(item,index) in (geneInfo.population|| '').split('/')">
                       <span v-if="geneInfo.population==='-'">
                        <a style="color: #93959a">
                   --
                </a>
                      </span>
                      <span v-else>
                         <el-tag>
                          {{ item }}
                        </el-tag>

                      </span>
                    </span>

              <!--              {{ // geneInfo.population }}-->
            </dd>

            <dt>Tissue Specificity</dt>
            <dd>
            <span v-for="(item,index) in (geneInfo.tissueSpecificity|| '').split(';')">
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
              <!--              {{ // geneInfo.tissueSpecificity  }}-->
            </dd>
            <dt>Gene ID</dt>
            <dd>
              <a class="detail_value_link"
                 style="font-size: 14px;color: #348afc;text-decoration: none"
                 :href=" 'https://www.ncbi.nlm.nih.gov/gene/'+ geneInfo.geneId">
                {{ geneInfo.geneId }}
              </a>
              <!--              {{ geneInfo.geneId }}-->
            </dd>
            <dt>Cellular Component Go</dt>
            <dd>
                    <span v-for="(item,index) in (geneInfo.cellularComponentGo|| '').split(';')">
                      <span v-if="index!==(geneInfo.cellularComponentGo|| '').split(';').length-1">
                        <a class="detail_value_link"
                           :href=" 'https://www.ebi.ac.uk/QuickGO/term/'+ item">
                          {{ item }}
                        </a>
                        ;
                      </span>
                       <span v-else-if="geneInfo.cellularComponentGo==='-'">
                        <a style="color: #93959a;text-decoration: none;">
                   --
                </a>
                      </span>
                      <span v-else>
                        <a class="detail_value_link"
                           :href=" 'https://www.ebi.ac.uk/QuickGO/term/'+ item">
                          {{ item }}
                        </a>
                      </span>
                    </span>
              <!--              {{ geneInfo.biologicalProcessGo }}-->
            </dd>
            <!--            <dt>染色体位置</dt>-->
            <!--            <dd>-->
            <!--              <div class="chromosome-vis">-->
            <!--                <div class="chromosome-bar"></div>-->
            <!--                <div class="gene-position"-->
            <!--                     :style="{-->
            <!--                                   left: positionStartPercent + '%',-->
            <!--                                   width: positionWidthPercent + '%'-->
            <!--                                 }">-->
            <!--                  <div class="gene-tooltip">{{ genePosition }}</div>-->
            <!--                </div>-->
            <!--              </div>-->
            <!--            </dd>-->
          </dl>
        </el-col>
        <el-col :span="8">
          <dl class="gene-info">
            <dt>geneSummary</dt>
            <dd>{{ geneInfo.geneSummary }}</dd>

            <!--            geneId-->
            <!--            <dt>Related links</dt>-->
            <!--            <dd>-->
            <!--              <el-button-->
            <!--                  v-for="(link, name) in geneInfo.links"-->
            <!--                  :key="name"-->
            <!--                  type="text"-->
            <!--                  :href="link"-->
            <!--                  target="_blank"-->
            <!--                  class="external-link">-->
            <!--                <i class="el-icon-link"></i> {{ name.toUpperCase() }}-->
            <!--              </el-button>-->
            <!--            </dd>-->
          </dl>
        </el-col>
      </el-row>
    </el-card>

    <!-- SV信息 -->
    <el-card class="sv-section" v-show="this.svCount > 0">
      <h2>List of SVs associated with gene {{ geneInfo.geneSymbol }}
      </h2>
      <!--      <div style="text-align: center">-->
      <!--        <img :src="require('@/assets/img/geneDetail0219/SVpiechart3.png')" style="height: 350px">-->
      <!--      </div>-->
      <el-table
          :data="svData1"
          stripe
          border
          style="width: 100%"
          :max-height="'800px'"
      >
        <el-table-column
            prop="id"
            label="SV ID"
            sortable
            width="200"
            fixed="left"/>
        <el-table-column
            prop="start"
            label="SV Start"
            sortable
            width="100"/>
        <el-table-column
            prop="end"
            label="SV End"
            sortable
            width="100"/>
        <el-table-column
            prop="length"
            label="Length"
            sortable
            width="90"/>
        <el-table-column
            prop="svType"
            label="SV Type"
            :filters="svTypeFilters"
            :filter-method="filterSVType"
            width="100">
          <template #default="{row}">
            <el-tag :color="svTypeColors[row.svType]" style="color: white">
              {{ row.svType }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
            prop="alleleFrequencyTotal"
            label="Frequency"
            sortable
            width="110">
          <template slot-scope="{ row: {alleleFrequencyTotal} }">
                    <span v-if="alleleFrequencyTotal<0.25">
                       <el-tag
                           type="primary">
                         {{ alleleFrequencyTotal.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="alleleFrequencyTotal<0.50">
                       <el-tag
                           type="success">
                         {{ alleleFrequencyTotal.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="alleleFrequencyTotal<0.75">
                       <el-tag
                           type="warning">
                         {{ alleleFrequencyTotal.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else>
                       <el-tag
                           type="danger">
                         {{ alleleFrequencyTotal.toFixed(4) }}
                       </el-tag>
                    </span>
          </template>

        </el-table-column>
        <!--        :render-header="renderheader"-->

        <el-table-column
            prop="af1001tib"
            label="Low Depth Tibetan"
            sortable
            width="160">
          <template slot-scope="{ row: {af1001tib} }">
                    <span v-if="af1001tib<0.25">
                       <el-tag

                           type="primary">
                         {{ af1001tib.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="af1001tib<0.50">
                       <el-tag

                           type="success">
                         {{ af1001tib.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="af1001tib<0.75">
                       <el-tag

                           type="warning">
                         {{ af1001tib.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else>
                       <el-tag

                           type="danger">
                         {{ af1001tib.toFixed(4) }}
                       </el-tag>
                    </span>
          </template>
        </el-table-column>
        <el-table-column
            prop="afTibetan"
            label="Tibetan"
            sortable
            width="100">
          <template slot-scope="{ row: {afTibetan} }">
                    <span v-if="afTibetan<0.25">
                       <el-tag

                           type="primary">
                         {{ afTibetan.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="afTibetan<0.50">
                       <el-tag

                           type="success">
                         {{ afTibetan.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="afTibetan<0.75">
                       <el-tag

                           type="warning">
                         {{ afTibetan.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else>
                       <el-tag

                           type="danger">
                         {{ afTibetan.toFixed(4) }}
                       </el-tag>
                    </span>
          </template>

        </el-table-column>

        <el-table-column
            prop="afBalti"
            label="Balti"
            sortable
            width="100">
          <template slot-scope="{ row: {afBalti} }">
                    <span v-if="afBalti<0.25">
                       <el-tag

                           type="primary">
                         {{ afBalti.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="afBalti<0.50">
                       <el-tag

                           type="success">
                         {{ afBalti.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="afBalti<0.75">
                       <el-tag

                           type="warning">
                         {{ afBalti.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else>
                       <el-tag

                           type="danger">
                         {{ afBalti.toFixed(4) }}
                       </el-tag>
                    </span>
          </template>

        </el-table-column>

        <el-table-column
            prop="afDeng"
            label="Deng"
            sortable
            width="100">
          <template slot-scope="{ row: {afDeng} }">
                    <span v-if="afDeng<0.25">
                       <el-tag

                           type="primary">
                         {{ afDeng.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="afDeng<0.50">
                       <el-tag

                           type="success">
                         {{ afDeng.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="afDeng<0.75">
                       <el-tag

                           type="warning">
                         {{ afDeng.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else>
                       <el-tag

                           type="danger">
                         {{ afDeng.toFixed(4) }}
                       </el-tag>
                    </span>
          </template>

        </el-table-column>


        <el-table-column
            prop="afGongbo"
            label="Gongbo"
            sortable
            width="100">
          <template slot-scope="{ row: {afGongbo} }">
                    <span v-if="afGongbo<0.25">
                       <el-tag

                           type="primary">
                         {{ afGongbo.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="afGongbo<0.50">
                       <el-tag
                           type="success">
                         {{ afGongbo.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="afGongbo<0.75">
                       <el-tag

                           type="warning">
                         {{ afGongbo.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else>
                       <el-tag

                           type="danger">
                         {{ afGongbo.toFixed(4) }}
                       </el-tag>
                    </span>
          </template>

        </el-table-column>

        <el-table-column
            prop="afLuhba"
            label="Luoba"
            sortable
            width="100">
          <template slot-scope="{ row: {afLuhba} }">
                    <span v-if="afLuhba<0.25">
                       <el-tag

                           type="primary">
                         {{ afLuhba.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="afLuhba<0.50">
                       <el-tag

                           type="success">
                         {{ afLuhba.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="afLuhba<0.75">
                       <el-tag

                           type="warning">
                         {{ afLuhba.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else>
                       <el-tag

                           type="danger">
                         {{ afLuhba.toFixed(4) }}
                       </el-tag>
                    </span>
          </template>

        </el-table-column>

        <el-table-column
            prop="afMonba"
            label="Monba"
            sortable
            width="100">
          <template slot-scope="{ row: {afMonba} }">
                    <span v-if="afMonba<0.25">
                       <el-tag

                           type="primary">
                         {{ afMonba.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="afMonba<0.50">
                       <el-tag

                           type="success">
                         {{ afMonba.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="afMonba<0.75">
                       <el-tag

                           type="warning">
                         {{ afMonba.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else>
                       <el-tag

                           type="danger">
                         {{ afMonba.toFixed(4) }}
                       </el-tag>
                    </span>
          </template>

        </el-table-column>

        <el-table-column
            prop="afWakhan"
            label="Wakhan"
            sortable
            width="100">
          <template slot-scope="{ row: {afWakhan} }">
                    <span v-if="afWakhan<0.25">
                       <el-tag

                           type="primary">
                         {{ afWakhan.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="afWakhan<0.50">
                       <el-tag

                           type="success">
                         {{ afWakhan.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="afWakhan<0.75">
                       <el-tag

                           type="warning">
                         {{ afWakhan.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else>
                       <el-tag

                           type="danger">
                         {{ afWakhan.toFixed(4) }}
                       </el-tag>
                    </span>
          </template>

        </el-table-column>

        <el-table-column
            prop="afSherpa"
            label="Sherpa"
            sortable
            width="100">
          <template slot-scope="{ row: {afSherpa} }">
                    <span v-if="afSherpa<0.25">
                       <el-tag

                           type="primary">
                         {{ afSherpa.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="afSherpa<0.50">
                       <el-tag

                           type="success">
                         {{ afSherpa.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="afSherpa<0.75">
                       <el-tag

                           type="warning">
                         {{ afSherpa.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else>
                       <el-tag

                           type="danger">
                         {{ afSherpa.toFixed(4) }}
                       </el-tag>
                    </span>
          </template>

        </el-table-column>

        <el-table-column
            prop="afTajik"
            label="Tajik"
            sortable
            width="100">
          <template slot-scope="{ row: {afTajik} }">
                    <span v-if="afTajik<0.25">
                       <el-tag
                           type="primary">
                         {{ afTajik.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="afTajik<0.50">
                       <el-tag
                           type="success">
                         {{ afTajik.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="afTajik<0.75">
                       <el-tag
                           type="warning">
                         {{ afTajik.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else>
                       <el-tag
                           type="danger">
                         {{ afTajik.toFixed(4) }}
                       </el-tag>
                    </span>
          </template>
        </el-table-column>

        <el-table-column
            prop="afKashmiri"
            label="Kashmiri"
            sortable
            width="100">
          <template slot-scope="{ row: {afKashmiri} }">
                    <span v-if="afKashmiri<0.25">
                       <el-tag

                           type="primary">
                         {{ afKashmiri.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="afKashmiri<0.50">
                       <el-tag

                           type="success">
                         {{ afKashmiri.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else-if="afKashmiri<0.75">
                       <el-tag

                           type="warning">
                         {{ afKashmiri.toFixed(4) }}
                       </el-tag>
                    </span>
            <span v-else>
                       <el-tag

                           type="danger">
                         {{ afKashmiri.toFixed(4) }}
                       </el-tag>
                    </span>
          </template>

        </el-table-column>
      </el-table>
    </el-card>

    <!-- Contigs信息 -->
    <el-card v-show="this.contigCount > 0">
      <h2>List of Contigs associated with gene {{ geneInfo.geneSymbol }}</h2>
      <el-table :data="contigData1" stripe border style="width: 100%" :max-height="'800px'">
        <el-table-column
            prop="contig"
            label="Contig ID"
            sortable
            fixed="left"
        />
        <el-table-column prop="chr" label="Chromosome">
          <template slot-scope="{ row: {chr} }">
            <span :class="{ notavailable: !chr }">
              {{ chr ? chr : 'NA' }}
            </span>
          </template>
        </el-table-column>
        <el-table-column
            prop="start"
            label="Start"
            sortable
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
            sortable
        >
          <template slot-scope="{ row: {end} }">
            <span :class="{ notavailable: !end }">
              {{ end ? end : 'NA' }}
            </span>
          </template>
        </el-table-column>
        <el-table-column
            prop="category"
            label="Category"
            sortable
        >
          <template slot-scope="{ row: {category} }">
            <el-tag
                effect="dark"
                :type="reputeType1[category]"
            >
              {{ category }}
            </el-tag>
          </template>

        </el-table-column>

        <el-table-column
            prop="length"
            label="Length"
            sortable
        />
        <el-table-column
            prop="population"
            label="Population"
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

      </el-table>
    </el-card>
    <!-- SNP信息 -->
    <!--    <el-card v-show="this.contigCount > 0">-->

    <el-card class="snp-section" v-show="this.snvCount > 0">
      <h2>List of SNPs associated with gene {{ geneInfo.geneSymbol }}</h2>
      <el-table :data="snpData1" stripe border style="width: 100%" :max-height="'800px'">
        <el-table-column prop="rsId" label="RS ID" width="130" fixed="left"/>
        <el-table-column prop="chr" label="Chromosome" width="120"/>
        <el-table-column prop="position" sortable label="Position" width="130"/>
        <el-table-column prop="ref" label="Reference Allele" width="150">
          <template slot-scope="{ row: {ref} }">
            <el-tag
                effect="dark"
                :type="reputeType[ref]"
                disable-transitions> {{ ref }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="alt" label="Alternative Allele" width="150">
          <template slot-scope="{ row: {alt} }">
            <el-tag
                effect="dark"
                :type="reputeType[alt]"
                disable-transitions> {{ alt }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="alleleCount" sortable label="Allele Count(/976)" width="170"></el-table-column>


        <el-table-column prop="alleleFrequency" sortable label="Allele Frequency" width="150">
          <template slot-scope="{ row: {alleleFrequency} }">
                    <span v-if="alleleFrequency<0.25">
                       <el-tag type="primary">{{ alleleFrequency.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="alleleFrequency<0.50">
                       <el-tag type="success">{{ alleleFrequency.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="alleleFrequency<0.75">
                       <el-tag type="warning">{{ alleleFrequency.toFixed(4) }}</el-tag>
                    </span>
            <span v-else>
                       <el-tag type="danger">{{ alleleFrequency.toFixed(4) }}</el-tag>
                    </span>
          </template>
        </el-table-column>
        <el-table-column prop="afBalti" sortable label="Balti" width="90">
          <template slot-scope="{ row: {afBalti} }">
                    <span v-if="afBalti<0.25">
                       <el-tag type="primary">{{ afBalti.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="afBalti<0.50">
                       <el-tag type="success">{{ afBalti.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="afBalti<0.75">
                       <el-tag type="warning">{{ afBalti.toFixed(4) }}</el-tag>
                    </span>
            <span v-else>
                       <el-tag type="danger">{{ afBalti.toFixed(4) }}</el-tag>
                    </span>
          </template>
        </el-table-column>
        <el-table-column prop="afDeng" sortable label="Deng" width="90">
          <template slot-scope="{ row: {afDeng} }">
                    <span v-if="afDeng<0.25">
                       <el-tag type="primary">{{ afDeng.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="afDeng<0.50">
                       <el-tag type="success">{{ afDeng.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="afDeng<0.75">
                       <el-tag type="warning">{{ afDeng.toFixed(4) }}</el-tag>
                    </span>
            <span v-else>
                       <el-tag type="danger">{{ afDeng.toFixed(4) }}</el-tag>
                    </span>
          </template>
        </el-table-column>
        <el-table-column prop="afGongbo" sortable label="Gongbo" width="100">
          <template slot-scope="{ row: {afGongbo} }">
                    <span v-if="afGongbo<0.25">
                       <el-tag type="primary">{{ afGongbo.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="afGongbo<0.50">
                       <el-tag type="success">{{ afGongbo.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="afGongbo<0.75">
                       <el-tag type="warning">{{ afGongbo.toFixed(4) }}</el-tag>
                    </span>
            <span v-else>
                       <el-tag type="danger">{{ afGongbo.toFixed(4) }}</el-tag>
                    </span>
          </template>
        </el-table-column>
        <el-table-column prop="afHan" sortable label="Han" width="90">
          <template slot-scope="{ row: {afHan} }">
                    <span v-if="afHan<0.25">
                       <el-tag type="primary">{{ afHan.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="afHan<0.50">
                       <el-tag type="success">{{ afHan.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="afHan<0.75">
                       <el-tag type="warning">{{ afHan.toFixed(4) }}</el-tag>
                    </span>
            <span v-else>
                       <el-tag type="danger">{{ afHan.toFixed(4) }}</el-tag>
                    </span>
          </template>
        </el-table-column>
        <el-table-column prop="afKashmiri" sortable label="Kashmiri" width="120">
          <template slot-scope="{ row: {afKashmiri} }">
                    <span v-if="afKashmiri<0.25">
                       <el-tag type="primary">{{ afKashmiri.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="afKashmiri<0.50">
                       <el-tag type="success">{{ afKashmiri.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="afKashmiri<0.75">
                       <el-tag type="warning">{{ afKashmiri.toFixed(4) }}</el-tag>
                    </span>
            <span v-else>
                       <el-tag type="danger">{{ afKashmiri.toFixed(4) }}</el-tag>
                    </span>
          </template>
        </el-table-column>
        <el-table-column prop="afLuhba" sortable label="Luhba" width="100">
          <template slot-scope="{ row: {afLuhba} }">
                    <span v-if="afLuhba<0.25">
                       <el-tag type="primary">{{ afLuhba.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="afLuhba<0.50">
                       <el-tag type="success">{{ afLuhba.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="afLuhba<0.75">
                       <el-tag type="warning">{{ afLuhba.toFixed(4) }}</el-tag>
                    </span>
            <span v-else>
                       <el-tag type="danger">{{ afLuhba.toFixed(4) }}</el-tag>
                    </span>
          </template>
        </el-table-column>
        <el-table-column prop="afMonba" sortable label="Monba" width="100">
          <template slot-scope="{ row: {afMonba} }">
                    <span v-if="afMonba<0.25">
                       <el-tag type="primary">{{ afMonba.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="afMonba<0.50">
                       <el-tag type="success">{{ afMonba.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="afMonba<0.75">
                       <el-tag type="warning">{{ afMonba.toFixed(4) }}</el-tag>
                    </span>
            <span v-else>
                       <el-tag type="danger">{{ afMonba.toFixed(4) }}</el-tag>
                    </span>
          </template>
        </el-table-column>
        <el-table-column prop="afSherpa" sortable label="Sherpa" width="100">
          <template slot-scope="{ row: {afSherpa} }">
                    <span v-if="afSherpa<0.25">
                       <el-tag type="primary">{{ afSherpa.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="afSherpa<0.50">
                       <el-tag type="success">{{ afSherpa.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="afSherpa<0.75">
                       <el-tag type="warning">{{ afSherpa.toFixed(4) }}</el-tag>
                    </span>
            <span v-else>
                       <el-tag type="danger">{{ afSherpa.toFixed(4) }}</el-tag>
                    </span>
          </template>
        </el-table-column>
        <el-table-column prop="afTajik" sortable label="Tajik" width="100">
          <template slot-scope="{ row: {afTajik} }">
                    <span v-if="afTajik<0.25">
                       <el-tag type="primary">{{ afTajik.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="afTajik<0.50">
                       <el-tag type="success">{{ afTajik.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="afTajik<0.75">
                       <el-tag type="warning">{{ afTajik.toFixed(4) }}</el-tag>
                    </span>
            <span v-else>
                       <el-tag type="danger">{{ afTajik.toFixed(4) }}</el-tag>
                    </span>
          </template>
        </el-table-column>
        <el-table-column prop="afTib" sortable label="Tibetan" width="100">
          <template slot-scope="{ row: {afTib} }">
                    <span v-if="afTib<0.25">
                       <el-tag type="primary">{{ afTib.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="afTib<0.50">
                       <el-tag type="success">{{ afTib.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="afTib<0.75">
                       <el-tag type="warning">{{ afTib.toFixed(4) }}</el-tag>
                    </span>
            <span v-else>
                       <el-tag type="danger">{{ afTib.toFixed(4) }}</el-tag>
                    </span>
          </template>
        </el-table-column>
        <el-table-column prop="afWakhan" sortable label="Wakhan" width="100">
          <template slot-scope="{ row: {afWakhan} }">
                    <span v-if="afWakhan<0.25">
                       <el-tag type="primary">{{ afWakhan.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="afWakhan<0.50">
                       <el-tag type="success">{{ afWakhan.toFixed(4) }}</el-tag>
                    </span>
            <span v-else-if="afWakhan<0.75">
                       <el-tag type="warning">{{ afWakhan.toFixed(4) }}</el-tag>
                    </span>
            <span v-else>
                       <el-tag type="danger">{{ afWakhan.toFixed(4) }}</el-tag>
                    </span>
          </template>
        </el-table-column>

        <!--        <el-table-column label="变异类型">-->
        <!--          <template #default="{row}">-->
        <!--            <el-tag :type="snpTagType(row.consequence)">-->
        <!--              {{ row.consequence }}-->
        <!--            </el-tag>-->
        <!--          </template>-->
        <!--        </el-table-column>-->
      </el-table>
    </el-card>

    <!-- 文献信息 -->
    <el-card class="literature-section" v-show="this.paperCount > 0">
      <h2>Related Literature</h2>
      <el-table :data="literatureData" stripe style="width: 100%" :max-height="'800px'">
        <el-table-column prop="reportedYear" label="Year of publication" width="180" sortable></el-table-column>
        <el-table-column prop="reference" label="Title">
          <template #default="{row}">
            <el-link :href="row.link" target="_blank">
              {{ row.reference }}
              <!--              <el-tag v-if="row.reportedRegion" size="mini" type="warning">-->
              <!--&lt;!&ndash;                Region &ndash;&gt;-->
              <!--                {{ row.reportedRegion }}-->
              <!--              </el-tag>-->
              <el-tag v-if="row.journal" size="mini">
                <!--                Journal -->
                {{ row.journal }}
              </el-tag>
            </el-link>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script>
// import EchartVue from 'vue-echarts'
// import 'echarts/lib/chart/bar'
// 修改导入语句
// import 'echarts/lib/chart/pie' // 增加饼图模块
// import 'echarts/lib/component/tooltip' // 增加提示框
// import 'echarts/lib/component/legend' // 增加图例
import {getDeepseekByGene, getDeepseekByInfo, getGeneAnnotationNew, getGeneListNew} from "@/api/query";

export default {
  components: {
    // 保持组件名为驼峰式（推荐）
    // EchartVue: EchartVue
  },
  data() {
    return {
      aq: {
        gene: "",
      },
      aqDeepseek: {
        geneName: "",
      },
      // 新增chartStyle定义
      chartStyle: {
        height: '300px',
        width: '100%'
      },
      showSVChart: true,
      reputeType: {
        'A': 'primary',
        'T': 'success',
        'C': 'warning',
        // 'DUP':'info',
        'G': 'danger',

      },
      reputeType1: {
        'REP': 'success',
        'LEP': 'warning',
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
      svData1: [],
      contigCount: '',
      snvCount: '',
      svCount: '',
      paperCount: '',
      svTypeColors: {
        DEL: '#FF6B6B',
        DUP: '#4ECDC4',
        INV: '#45B7D1',
        INS: '#96CEB4',
        BND: '#D4A5A5',
        CNV: '#659c9f',
      },
      // showSVChart: true,
      deepseekByGene: '',
      deepseekByInfo: '',
      geneInfo: {
        biologicalProcessGo: '',
        cellularComponentGo: '',
        chr: '',
        contigCount: '',
        countPopulation: '',
        description: '',
        end: '',
        geneId: '',
        geneLocation: '',
        geneSummary: '',
        geneSymbol: '',
        geneType: '',
        gwasNhgriEbi: '',
        keggPathway: '',
        molecularFunctionGo: '',
        population: '',
        proteinExpressionNormalProteinAtlas: '',
        proteinFunctionProteinAtlas: '',
        proteinFunctionsChatgpt: '',
        pubmedCount: '',
        relatedEnsembl: '',
        start: '',
        svCount: '',
        synonyms: '',
        tissueSpecificity: '',
        variations: '',
      },

      contigData1: [],
      snpData1:
          [],
      literatureData:
          [],
    }
  },
  created() {
    if (this.$route.params.gene !== undefined && this.$route.params.gene !== null) {
      // 增加页面数据缓存功能，先移除gene缓存
      sessionStorage.removeItem('gene');
      // 赋值
      this.aq.gene = this.$route.params.gene
      // 加上缓存
      sessionStorage.setItem('gene', this.aq.gene);
      console.log('HometoSearch params is---------- ', this.$route.params);
    } else {
      // 如果this.$route.params没有值，那么就读取缓存
      if (sessionStorage.getItem('gene') !== undefined && sessionStorage.getItem('gene') !== null) {
        this.aq.gene = sessionStorage.getItem('gene');
      } else {
        this.aq.gene = "EPAS1"
      }
      console.log('sessionStorage params is---------- ', this.aq.gene);
    }
    this.getGeneAnnotation(this.aq)
  },

  computed: {
    genePosition() {
      return `${this.geneInfo.chromosome}:${this.geneInfo.start.toLocaleString()}-${this.geneInfo.end.toLocaleString()}`
    },
    svTypeFilters() {
      const types = [...new Set(this.svData1.map(item => item.SVType))]
      return types.map(SVType => ({text: SVType, value: SVType}))
    },
    positionStartPercent() {
      return ((this.geneInfo.start / this.geneInfo.chromosomeLength) * 100).toFixed(2)
    },
    positionWidthPercent() {
      return (((this.geneInfo.end - this.geneInfo.start) / this.geneInfo.chromosomeLength) * 100).toFixed(2)
    },

  },
  methods: {
    handleSearch() {
      // 增加页面数据缓存功能，先移除gene缓存
      sessionStorage.removeItem('gene');
      this.getGeneAnnotation(this.aq)
      // 加上缓存
      sessionStorage.setItem('gene', this.aq.gene);
    },
    handleDeepseek() {
      this.getDeepseekByGeneAnnotation(this.aq)
    },
    handleDeepseekInfo() {
      this.getDeepseekByInfoAnnotation(this.aq)
    },
  async getDeepseekByGeneAnnotation(query) {
      this.aqDeepseek.geneName = this.aq.gene
      query = {
       ...this.aqDeepseek,
      }
      // query = this.aq.gene
      //设置前端传给后端的  json对象
      const params = query;
      console.log('GeneAnnotationList query is ', params)
      await getDeepseekByGene(params)
          // await fetchContigList(query)
          .then((response) => {
            const {data} = response.data
            console.log('genePage geneList response.data is ', data)
            this.deepseekByGene = response.data
          })
          .catch((error) => {
            // this.$message({
            //   message: 'fetch allele frequency list error ' + error,
            //   type: 'error'
            // })
            console.log(error)
            this.tableLoading = false
          })
    },
//    async getDeepseekByGeneAnnotation(query) {
//      const mockData = `Here is the interpretation result:
//
//    # Gene Annotation: G6PT

//    - Basic Information
//    - Gene Symbol: G6PT  
//    - Gene Name: Glucose-6-phosphate transporter  
//    - Aliases: SLC37A4, G6PT1  
//    - Location: Chromosome 11q23.3  
//    - Genomic Coordinates (GRCh38):** chr11:118,548,241-118,562,549  
//
//    - Function
//    - Encodes the glucose-6-phosphate transporter protein, which is critical for the transport of glucose-6-phosphate into the endoplasmic reticulum.  
//    - Plays a key role in glycogen metabolism and gluconeogenesis.  
//    - Essential for maintaining glucose homeostasis in the liver, kidney, and intestine.  
//
//    - Associated Diseases
//    - **Glycogen Storage Disease Type Ib (GSD-Ib):** Caused by mutations in the G6PT gene, leading to impaired glucose metabolism and accumulation of glycogen in tissues. Symptoms include hypoglycemia, hepatomegaly, and growth retardation.  
//
//    - Pathways
//    - Glycolysis / Gluconeogenesis  
//    - Glycogen metabolism  
//    - Glucose homeostasis  
//
//    - Protein Information
//    - Protein Name: Glucose-6-phosphate transporter 1  
//    - UniProt ID: O43826  
//    - Protein Size: 429 amino acids  
//    - Domains: Major facilitator superfamily (MFS) transporter domain  
//
//    - Expression Profile
//    - Highly expressed in the liver, kidney, and small intestine.  
//    - Moderate expression in pancreatic islets and adrenal glands.  
//
//    - Interactions
//    - Interacts with glucose-6-phosphatase (G6PC) to form a functional complex for glucose metabolism.  
//
//    - Variants and Polymorphisms
//    A list of clinically significant variants can be found in databases such as ClinVar or HGMD.
//
//    - References
//    1. UniProt: [O43826](https://www.uniprot.org/uniprot/O43826)  
//    2. OMIM: [602671](https://omim.org/entry/602671)  
//    3. ClinVar: [G6PT variants](https://www.ncbi.nlm.nih.gov/clinvar/?term=G6PT%5Bgene%5D)  
//    `;
//
      // 模拟后端 response 数据结构
//      this.deepseekByGene = {
//        data: mockData
//      };
//    },


    async getDeepseekByInfoAnnotation(query) {
      this.aqDeepseek.geneName = this.aq.gene
      query = {
        ...this.aqDeepseek,
      }
      // query = this.aq.gene
      //设置前端传给后端的  json对象
      const params = query;
      console.log('GeneAnnotationList query is ', params)
      await getDeepseekByInfo(params)
          .then((response) => {
            const {data} = response.data
            console.log('genePage geneList response.data is ', data)
            this.deepseekByInfo = response.data
          })
          .catch((error) => {
            console.log(error)
            this.tableLoading = false
          })
    },

    async getGeneAnnotation(query) {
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
      console.log('GeneAnnotationList query is ', params)
      await getGeneAnnotationNew(params)
          // await fetchContigList(query)
          .then((response) => {
            const {data} = response.data
            console.log('genePage geneList response.data is ', data)
            this.geneInfo = response.data.gene
            if (response.data.svList != null) {
              this.svData1 = response.data.svList
            }
            if (response.data.snvList != null) {
              this.snpData1 = response.data.snvList
            }
            if (response.data.contigList != null) {
              this.contigData1 = response.data.contigList
            }
            if (response.data.paperList != null) {
              this.literatureData = response.data.paperList
            }
            // this.literatureData = response.data.paperList
            this.contigPop = response.data.contigPop
            this.svType = response.data.svType
            this.svCount = response.data.svCount
            this.contigCount = response.data.contigCount
            this.snvCount = response.data.snvCount
            this.paperCount = response.data.paperCount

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
    },
    // 饿了么UI的表头函数渲染方式，这种方式和表头插槽方式有点类似
    // 也是把表头的数据文字分割成两块，然后将内容渲染到两个div中（div自动换行）
    renderheader(h, {column, $index}) {
      return h("div", {}, [
        h("div", {}, column.label.split(",")[0]),
        h("div", {}, column.label.split(",")[1]),
      ]);
    },
    toggleSVChart() {
      this.showSVChart = !this.showSVChart
      this.$nextTick(() => this.$refs.svChart?.resize())
    },
    filterSVType(value, row) {
      return row.SVType === value
    },
    filterPathogenicity(value, row) {
      return row.pathogenicity === value
    },
    svLengthColor(length) {
      if (length > 1000) return '#FF0000'
      if (length > 500) return '#FFA500'
      return '#008000'
    },
    snpTagType(consequence) {
      const typeMap = {
        'missense': 'warning',
        'nonsense': 'danger',
        'synonymous': 'success',
        'intronic': 'info'
      }
      return typeMap[consequence] || 'info'
    }
  }
}
</script>

<style scoped>
.chromosome-vis {
  position: relative;
  height: 30px;
  background: #f5f7fa;
  border-radius: 15px;
  margin: 10px 0;
}

.chromosome-bar {
  position: absolute;
  left: 5%;
  right: 5%;
  top: 45%;
  height: 10px;
  background: #c0d3f8;
  border-radius: 5px;
}

.gene-position {
  position: absolute;
  top: 30%;
  height: 40%;
  background: #203df8;
  border-radius: 3px;
  transition: all 0.3s;
}

.gene-position:hover {
  background: #79bbff;
}

.gene-tooltip {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
  background: #303133;
  color: #fff;
  padding: 5px 10px;
  border-radius: 4px;
  opacity: 0;
  transition: opacity 0.3s;
}

.gene-position:hover .gene-tooltip {
  opacity: 1;
}

.external-link {
  margin-right: 10px;
  padding: 5px 10px;
  border-radius: 4px;
  transition: all 0.3s;
}

.external-link:hover {
  background: #ecf5ff;
  color: #409EFF;
}

@media (max-width: 768px) {
  .el-col {
    width: 100% !important;
  }

  .el-table {
    overflow-x: auto;
    display: block;
  }

  .echarts {
    height: 200px !important;
  }
}

.sv-section .el-table__row .el-tag {
  width: 60px;
  text-align: center;
  border: none;
}

.pathogenicity-badge {
  display: inline-block;
  padding: 5px 10px;
  border-radius: 15px;
  font-size: 12px;
  color: white;
}

.pathogenicity-badge[value="Pathogenic"] {
  background-color: #FF4757;
}

.pathogenicity-badge[value="Likely Pathogenic"] {
  background-color: #FFA502;
}

.pathogenicity-badge[value="Uncertain"] {
  background-color: #A4B0BE;
}

.pathogenicity-badge[value="Likely Benign"] {
  background-color: #2ED573;
}
</style>
