<template>
  <div>
    <b-navbar expand="lg" toggleable="lg" type="dark" style="background-color: #20386e;">
      <!-- <b-navbar>支持标准 Bootstrap v4 可用的背景颜色变体。将variant属性设置为以下值之一可更改背景颜色：primary、success、info、warning、danger、dark或light。
      type通过将prop 设置为light使用浅色背景颜色变体或dark深色背景颜色变体来控制文本颜色。-->
      <!-- toggleable Boolean或者String	false	设置为“true”表示导航栏始终折叠，或设置为导航栏将展开的特定断点：“sm”、“md”、“lg”或“xl”-->
      <b-navbar-brand href="#" class="navBrand1 ">
        HIGH.PAN
        <!--        Pangenome.Highland-->
      </b-navbar-brand>
      <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>
      <b-collapse id="nav-collapse" is-nav class="justify-content-end" style="margin-right: 10px">
        <b-navbar-nav fill="fill" variant="dark" class="ml-auto" active-class="active-class"
                      exact-path-active-class="exact-path-active-class">
          <b-nav-item href="#/home">Home</b-nav-item>
          <b-nav-item-dropdown text="NGS" right>
            <b-dropdown-item href="#/contigs">Contig</b-dropdown-item>
            <b-dropdown-item href="#/sv">SV</b-dropdown-item>
            <b-dropdown-item href="#/genes">Gene</b-dropdown-item>
            <b-dropdown-item href="#/snpNew">SNP</b-dropdown-item>
            <b-dropdown-item href="#/paper">HAA Gene</b-dropdown-item>
          </b-nav-item-dropdown>

<!--           <b-nav-item-dropdown text="TGS" right>
            <b-dropdown-item href="#/svCHM13">SV</b-dropdown-item>
            <b-dropdown-item href="#/snpCHM13">SNP</b-dropdown-item>
          </b-nav-item-dropdown> -->

          <b-nav-item-dropdown text="Tools" right>
            <b-dropdown-item href="#/blast">Blast</b-dropdown-item>
            <b-dropdown-item href="#/browse">Browser</b-dropdown-item>
            <b-dropdown-item href="#/graph">Graph</b-dropdown-item>
          </b-nav-item-dropdown>
          <b-nav-item-dropdown text="Annotation" right>
            <b-dropdown-item href="#/geneAnnotation">Gene Annotation</b-dropdown-item>
<!--            <b-dropdown-item href="#/kegg">KEGG</b-dropdown-item>-->
<!--            <b-dropdown-item href="#/go">GO</b-dropdown-item>-->
          </b-nav-item-dropdown>
          <b-nav-item href="#/population">Population</b-nav-item>
<!--          <b-nav-item href="#/update">Update</b-nav-item>-->
          <b-nav-item href="#/statistics">Statistics</b-nav-item>
          <b-nav-item href="#/data">Data</b-nav-item>
          <b-nav-item href="#/userGuide">User Guide</b-nav-item>
          <b-nav-item href="#/about">About</b-nav-item>
        </b-navbar-nav>
      </b-collapse>
    </b-navbar>
  </div>
</template>
<script setup lang="ts">
</script>
<style lang="scss" scoped>

.navBrand1 {
  //background: #20386e;
  width: 20%;
  font-size: 1.5rem;
  font-weight: 550;
  line-height: 1px;
  //color: #e83e8c;
  //color: #f6870f;
  color: white;
  padding-left: 20px;
  //text-align: center;
  //height: 50px;
  //position: absolute;
  //right: 79%;
}

::v-deep .dropdown-item:hover, ::v-deep .dropdown-item:focus {
  color: #f6870f;
  text-decoration: none;
  background-color: #f0f6fc;
}

::v-deep .nav-link {
  color: #fff !important;
}

//对导航栏修改属性
::v-deep .nav-link:hover, ::v-deep .nav-link:focus {
  color: #f6870f !important;
  text-decoration: underline;
}

</style>
