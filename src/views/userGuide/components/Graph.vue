<template>
  <div style="margin: 10px;width: 1100px;text-align: justify;">
    <div>
      <div style="font-size: 19px;margin-bottom: 20px">
        Users can specify a position scale in the T2T reference coordinate system to visualize the regional pangenome
        graph representation and download the graph file.
      </div>
      <img src="@/assets/img/userGuide/graph1.png"
           style="width:70%;border-radius: 5px;margin-top: 15px;margin-left: 35px">
      <div class="JbrowswContent">
        Figure 1. Submit the genomic positions to plot a graph.
      </div>
      <img src="@/assets/img/userGuide/graph2.png"
           style="width:70%;border-radius: 5px;margin-top: 15px;margin-left: 35px">

      <div class="JbrowswContent">
        Figure 2. Download the graph.
      </div>


    </div>
  </div>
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


