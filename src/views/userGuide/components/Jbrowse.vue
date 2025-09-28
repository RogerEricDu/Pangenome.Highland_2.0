<template>
<!--  <div style="margin: 10px;width: 1100px;text-align: justify;">-->
    <div>
      <div style="font-size: 19px;margin-bottom: 20px">
        The visualization page of Pangenome.Highland Browse contains the both-end placed sequences (BEPs), the
        single-end placed sequences (SEPs), as well as the unplaced sequences (UPs) from more than 1500 highlander
        individual genomes. At the current version, we displayed 3 samples by default. The pangenome reference
        (Pangenome. Highland) was constructed by merging the human reference genome GRCh 38 and all the
        non-reference sequences (BEPs, SEPs and UPs). Additionally, the genetic map for the NCBI RefSeq Genes was
        provided at the bottom.
      </div>

<!--      <div class="littleTitle">-->
<!--        Adding Tracks-->
<!--      </div>-->
      <h2>Adding Tracks</h2>

      <div class="JbrowswContent">
        Users can press the ‘Open track selector’ button to select samples (sample contig stands for the BEPs and SEPs,
        Sample NonRef stands for the UPs). The genome browser also allows more samples by offering a URL to a file that
        may be loaded, or users can upload files from their local storages.
      </div>
      <img src="@/assets/img/userGuide/browser1.png"
           style="width:90%;border-radius: 5px;margin-top: 15px;margin-left: 35px">

      <div class="JbrowswContent">
        Figure 1. (1) Open the 'Available tracks' widget with the button on the far left of the linear genome view. (2)
        The orange plus (+) icon button in the bottom right corner of the 'Available Tracks' widget can be used to
        launch the 'Add a track' form.
      </div>

      <img src="@/assets/img/userGuide/wps_doc_1.png"
           style="width:90%;border-radius: 5px;margin-top: 15px;margin-left: 35px">
      <div class="JbrowswContent">
        Figure 2. ‘Add a track’ form can be used to support other samples by providing Main File with file format ‘.
        bam’ and Index File with ‘. bai’.
      </div>

      <h2>Track Menu</h2>

<!--      <div class="littleTitle">-->
<!--        Track Menu-->
<!--      </div>-->
      <div class="JbrowswContent">
        Users can press the track menu or the track selector button to access functions specific to a certain track
        ("..." icon)
      </div>

      <img src="@/assets/img/userGuide/browser3.png"
           style="width:90%;border-radius: 5px;margin-top: 15px;margin-left: 35px">
      <div class="JbrowswContent">
        Figure 3. A screenshot showing how to open the track menu, users can use it to minimize the track or seek for
        some details.

      </div>

      <h2> Custom Selection</h2>

<!--      <div class="littleTitle">-->
<!--        Custom Selection-->
<!--      </div>-->
      <div class="JbrowswContent">
        There are several methods supported for users to create customized region.
        <p>
          1)Using the scale bar which accepts a click-and-drag action to select a region.

        </p>
        <p>
          2)Clicking the pan button to scroll left or right.

        </p>
        <p>
          3)Using the search box to select region precisely with a basic unit of bases.

        </p>
        <p>
          4)Using the zoom button or the slider to enlarge or narrow the scale of the selected region (The specific size
          is displayed on the left).
        </p>

      </div>

      <img src="@/assets/img/userGuide/browser4.png"
           style="width:90%;border-radius: 5px;margin-top: 15px;margin-left: 35px">
      <div class="JbrowswContent">
        Figure 4. A Screenshot showing the relevant buttons for creating the customized region.
      </div>
      <h2>Sequence Track</h2>

<!--      <div class="littleTitle">-->
<!--        Sequence Track-->
<!--      </div>-->

      <div class="JbrowswContent">
        Zoom on the view to compare the sequence among samples and references with bases. Users can scroll side to side
        using click and drag, and the pan button mentioned above can also be used to scroll for assistance.
      </div>

      <div class="JbrowswContent">
        Putting the mouse on the SNP can we obtain some further information of the individual SNP.

      </div>

      <img src="@/assets/img/userGuide/browser5.png"
           style="width:90%;border-radius: 5px;margin-top: 15px;margin-left: 35px">
      <div class="JbrowswContent">
        Figure 5. A screenshot showing the sequence comparison among samples and references we display. Each base has
        its unique color to represent (DEEP GREEN for Adenine, RED for Thymine, BLUE for Cytosine, and ORANGE for
        Guanine).


      </div>

      <h2>Settings</h2>

<!--      <div class="littleTitle">-->
<!--        Settings-->
<!--      </div>-->
      <div class="JbrowswContent">
        Users can change several options, such as the track names and the type of the graph files they want to export,
        by clicking the menu bar above the "Open track selector."
      </div>

      <img src="@/assets/img/userGuide/browser6.png"
           style="width:90%;border-radius: 5px;margin-top: 15px;margin-left: 35px">
      <div class="JbrowswContent">
        Figure 6. Functions of the menu bar.
      </div>
      <div>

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


