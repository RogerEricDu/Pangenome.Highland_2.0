<template>
<!--  <div style="margin: 10px;width: 1100px;text-align: justify;">-->
    <div>

<!--      <div class="littleTitle">-->
<!--        Home-->
<!--      </div>-->
      <h2>Home</h2>

      <div class="JbrowswContent">
        Click the ‘Search’ button to search for a gene or region.
      </div>
      <div class="JbrowswContent">
        To search for a particular gene or region, users can enter one or more of the following: Chromosome, start
        position, end position, or gene number. The search engine supports a single-conditional query by entering one
        condition, a multi-conditional comprehensive inquiry by entering several conditions, or a direct click on the
        'Search' button without any conditions to display all the results.
      </div>
      <img src="@/assets/img/userGuide/search1.png"
           style="width:90%;border-radius: 5px;margin-top: 15px;margin-left: 35px">
      <div class="JbrowswContent">
        Figure 1. Navigation of gene searching.
      </div>
      <h2>Genes</h2>

<!--      <div class="littleTitle">-->
<!--        Genes-->
<!--      </div>-->

      <div style="font-size: 19px;margin-bottom: 20px">
        This genes page contains a gene searching system which is the same as the one in ‘Home’ page. Our database
        provides novel sequences missing from the human reference genome (GRCh38) for highlanders and further
        information of genes.
      </div>

      <div style="font-size: 19px;margin-bottom: 20px">
        The information on the gene and contig can be exported, and each page's content can be customized.
      </div>


<!--      <div style="font-size: 19px;margin-bottom: 20px">-->
<!--        Exporting the information of gene & contig and adjusting the content displayed per page are supported.-->
<!--      </div>-->
      <img src="@/assets/img/userGuide/search2.png"
           style="width:90%;border-radius: 5px;margin-top: 15px;margin-left: 35px">
      <div style="font-size: 19px;margin-bottom: 20px">
        Figure 2. Navigation of gene searching.
      </div>
      <img src="@/assets/img/userGuide/search3.png"
           style="width:90%;border-radius: 5px;margin-top: 15px;margin-left: 35px">
      <div style="font-size: 19px;margin-bottom: 20px">
        Figure 3. A screenshot showing how to export and customize the Table size.
      </div>


    </div>
<!--  </div>-->
</template>


<script>


</script>
<style>
.littleTitle::before {
  display: inline-block;
  content: '';
  width: 4px;
  height: 20px;
  margin-right: 10px;
  border-radius: 1px;
  /*background-color: var(--subtext-color);*/
  background-color: rgb(32, 56, 110);
}

.littleTitle {
  background-color: rgb(246, 251, 253);
  border-radius: 5px;
  height: 60px;
  color: rgb(32, 56, 110);
  line-height: 60px;
  font-size: 28px;
  font-weight: 540;
  text-align: left;
  /* margin-bottom: 20px; */
}

.JbrowswContent {
  margin-top: 10px;
  font-size: 19px;
}


</style>


