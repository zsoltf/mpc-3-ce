/* Exact 3.10 native Duplicate Sequence proof. The fixture still substitutes
 * native command execution below; these bytes prove only the admitted ABI. */
/* These whole ranges come from the paired command coordinate profiles. The
 * witness table below uses 3.10.0-relative offsets within them. */
static const struct {uint32_t mpc310,mpc310112,length;} duplicate_fixture_ranges[]={
 {0x11e190cu,0x11f291cu,0x3a8u},
 {0x1ad4a4cu,0x1aefa64u,0x1b8u},
 {0x1ad5284u,0x1af029cu,0x9d4u},
 {0x1ad2568u,0x1aed580u,0x538u},
 {0x290f390u,0x294db90u,0xbcu},
 {0x29410e4u,0x297fa4cu,0xf0u},
 {0x2ead1b8u,0x2f3a180u,0x52fcu},
 {0x1f9ba7cu,0x1fb7d44u,0x178u},
 {0x2949214u,0x2987f20u,0xd98u},
 {0x15f5fe4u,0x1606ea4u,0x22cu},
 {0x934b18u,0x940b10u,0x270u},
 {0x948a20u,0x954a18u,0x2d8u},
 {0x2945d14u,0x29849ecu,0x29cu},
 {0x2943bacu,0x2982514u,0x1f8u},
 {0x98cc2cu,0x998c24u,0x258u},
};
static uint32_t duplicate_fixture_address(uint32_t address){
#ifdef MODEL_FIRMWARE_311012
 switch(address){
  case 0x934b18u:return 0x957c78u;
  case 0x948a20u:return 0x96bb80u;
  case 0x98cc2cu:return 0x9afd8cu;
  case 0x98cd20u:return 0x9afe80u;
  case 0xe6333cu:return 0xe85e1cu;
  case 0x1011e80u:return 0x1038014u;
  case 0x11e190cu:return 0x120b004u;
  case 0x11e1938u:return 0x120b030u;
  case 0x11e194cu:return 0x120b044u;
  case 0x11e1950u:return 0x120b048u;
  case 0x11e1954u:return 0x120b04cu;
  case 0x11e195cu:return 0x120b054u;
  case 0x11e1960u:return 0x120b058u;
  case 0x11e1964u:return 0x120b05cu;
  case 0x11e1968u:return 0x120b060u;
  case 0x11e1990u:return 0x120b088u;
  case 0x11e19d0u:return 0x120b0c8u;
  case 0x11e19e0u:return 0x120b0d8u;
  case 0x11e1a10u:return 0x120b108u;
  case 0x15f5fe4u:return 0x1626cecu;
  case 0x1ad2568u:return 0x1b385a0u;
  case 0x1ad280cu:return 0x1b38844u;
  case 0x1ad2814u:return 0x1b3884cu;
  case 0x1ad4a4cu:return 0x1b3aa84u;
  case 0x1ad4a90u:return 0x1b3aac8u;
  case 0x1ad4ae0u:return 0x1b3ab18u;
  case 0x1ad4af4u:return 0x1b3ab2cu;
  case 0x1ad4afcu:return 0x1b3ab34u;
  case 0x1ad5284u:return 0x1b3b2bcu;
  case 0x1ad52b0u:return 0x1b3b2e8u;
  case 0x1ad52d4u:return 0x1b3b30cu;
  case 0x1ad52d8u:return 0x1b3b310u;
  case 0x1ad52e8u:return 0x1b3b320u;
  case 0x1ad5328u:return 0x1b3b360u;
  case 0x1ad5418u:return 0x1b3b450u;
  case 0x1ad5420u:return 0x1b3b458u;
  case 0x1ad5428u:return 0x1b3b460u;
  case 0x1ad5608u:return 0x1b3b640u;
  case 0x1ad5610u:return 0x1b3b648u;
  case 0x1ad5618u:return 0x1b3b650u;
  case 0x1ad56f0u:return 0x1b3b728u;
  case 0x1ad56f8u:return 0x1b3b730u;
  case 0x1ad56fcu:return 0x1b3b734u;
  case 0x1ad5710u:return 0x1b3b748u;
  case 0x1ad5718u:return 0x1b3b750u;
  case 0x1ad571cu:return 0x1b3b754u;
  case 0x1ad5720u:return 0x1b3b758u;
  case 0x1ad5774u:return 0x1b3b7acu;
  case 0x1f9ba7cu:return 0x201816cu;
  case 0x290f390u:return 0x29dd8b0u;
  case 0x290f3b8u:return 0x29dd8d8u;
  case 0x290f3c4u:return 0x29dd8e4u;
  case 0x290f3d0u:return 0x29dd8f0u;
  case 0x290f3ecu:return 0x29dd90cu;
  case 0x290f3f8u:return 0x29dd918u;
  case 0x290f3fcu:return 0x29dd91cu;
  case 0x290f43cu:return 0x29dd95cu;
  case 0x290f444u:return 0x29dd964u;
  case 0x29410e4u:return 0x2a0f76cu;
  case 0x2941134u:return 0x2a0f7bcu;
  case 0x2943bacu:return 0x2a12234u;
  case 0x2943c38u:return 0x2a122c0u;
  case 0x2943c40u:return 0x2a122c8u;
  case 0x2945d14u:return 0x2a1470cu;
  case 0x2945d18u:return 0x2a14710u;
  case 0x2945d24u:return 0x2a1471cu;
  case 0x2945d40u:return 0x2a14738u;
  case 0x2945d50u:return 0x2a14748u;
  case 0x2945d54u:return 0x2a1474cu;
  case 0x2945d5cu:return 0x2a14754u;
  case 0x2945d60u:return 0x2a14758u;
  case 0x2945d68u:return 0x2a14760u;
  case 0x2945da4u:return 0x2a1479cu;
  case 0x2945dacu:return 0x2a147a4u;
  case 0x2945de4u:return 0x2a147dcu;
  case 0x2945de8u:return 0x2a147e0u;
  case 0x2945decu:return 0x2a147e4u;
  case 0x2945df0u:return 0x2a147e8u;
  case 0x2945df4u:return 0x2a147ecu;
  case 0x2945e10u:return 0x2a14808u;
  case 0x2945e14u:return 0x2a1480cu;
  case 0x2945e30u:return 0x2a14828u;
  case 0x2945e34u:return 0x2a1482cu;
  case 0x2945e70u:return 0x2a14868u;
  case 0x2945e8cu:return 0x2a14884u;
  case 0x2945e90u:return 0x2a14888u;
  case 0x2945ea4u:return 0x2a1489cu;
  case 0x2945ea8u:return 0x2a148a0u;
  case 0x2945eb0u:return 0x2a148a8u;
  case 0x2945ebcu:return 0x2a148b4u;
  case 0x2945ec8u:return 0x2a148c0u;
  case 0x2945ed8u:return 0x2a148d0u;
  case 0x2945edcu:return 0x2a148d4u;
  case 0x2945ee0u:return 0x2a148d8u;
  case 0x2945ef4u:return 0x2a148ecu;
  case 0x2949214u:return 0x2a17c40u;
  case 0x2949218u:return 0x2a17c44u;
  case 0x2949224u:return 0x2a17c50u;
  case 0x29492a8u:return 0x2a17cd4u;
  case 0x29492acu:return 0x2a17cd8u;
  case 0x29492b0u:return 0x2a17cdcu;
  case 0x29571e8u:return 0x2a25c5cu;
  case 0x2ead1b8u:return 0x2fe3750u;
  case 0x2eaf188u:return 0x2fe5358u;
  case 0x2eaf18cu:return 0x2fe535cu;
  case 0x2eaf190u:return 0x2fe5360u;
 }
 require(0,"Duplicate witness must resolve in the selected 3.11 firmware");
#elif defined(MODEL_FIRMWARE_310112)
 for(unsigned i=0;i<sizeof duplicate_fixture_ranges/sizeof duplicate_fixture_ranges[0];i++){
  uint32_t base=duplicate_fixture_ranges[i].mpc310;
  if(address>=base&&address-base<duplicate_fixture_ranges[i].length)
   return duplicate_fixture_ranges[i].mpc310112+(address-base);
 }
 /* Native call targets outside the guarded Duplicate Sequence functions. */
 switch(address){
  case 0x1011e80u:return 0x101fbe4u;
  case 0x29571e8u:return 0x2995f3cu;
  case 0xe6333cu:return 0xe6f51cu;
 }
 require(0,"Duplicate witness must resolve in the selected firmware");
#endif
 return address;
}
static void sequence_duplicate_native_310_checks(void){
 for(unsigned i=0;i<sizeof duplicate_fixture_ranges/sizeof duplicate_fixture_ranges[0];i++)
  require(guarded_bytes(duplicate_fixture_address(duplicate_fixture_ranges[i].mpc310),duplicate_fixture_ranges[i].length)!=NULL,
          "Duplicate whole native range");
#ifdef MODEL_FIRMWARE_311012
 enum {expected_root_audio=0x318,expected_audio_navigator=0x400,expected_editor_root=0x36c};
#elif defined(MODEL_FIRMWARE_310112)
 enum {expected_root_audio=0x314,expected_audio_navigator=0x3f8,expected_editor_root=0x37c};
#else
 enum {expected_root_audio=0x30c,expected_audio_navigator=0x3e8,expected_editor_root=0x37c};
#endif
 static const uint32_t words[][2]={
  {0x11e1938u,0xe5902038u},
  {0x11e194cu,0xe5903024u},
  {0x11e1960u,0xe5942054u},
  {0x11e1964u,0xe5943004u},
  {0x11e1968u,0xe594b050u},
  {0x11e1990u,0xe284104cu},
  {0x11e1950u,0xe1520003u},
  {0x11e1954u,0xa000041u},
  {0x11e195cu,0xe3000668u},
  {0x11e19e0u,0xe5930b38u},
  {0x1ad4af4u,0xe5848030u},
  {0x1ad4ae0u,0xe5847034u},
  {0x1ad4afcu,0xe5849038u},
  {0x1ad4a90u,0xe3a0103au},
  {0x1ad52b0u,0xe5961034u},
  {0x1ad52d4u,0xe5961038u},
  {0x1ad56f0u,0xe5984250u},
  {0x1ad56fcu,0xe1500004u},
  {0x1ad5774u,0xeaffffddu},
  {0x1ad5718u,0xe5960030u},
  {0x1ad52d8u,0xe1a0b000u},
  {0x1ad52e8u,0xe1a08000u},
  {0x1ad5608u,0xe1a0100bu},
  {0x1ad5610u,0xe1a00008u},
  {0x2949218u,0xe1a04000u},
  {0x2949224u,0xe1a0b001u},
  {0x29492a8u,0xe5db1258u},
  {0x2945df0u,0xe5c45258u},
  {0x1ad571cu,0xe5981250u},
  {0x1ad5710u,0xe5860650u},
  {0x1ad5328u,0xe2864040u},
  {0x1ad5418u,0xe1a00004u},
  {0x1ad5420u,0xe1a01008u},
  {0x1ad280cu,0xe5960030u},
  {0x290f3b8u,0xe591cb00u},
  {0x290f3c4u,0xe5911af8u},
  {0x290f3d0u,0xe5d22258u},
  {0x290f3f8u,0xe5803000u},
  {0x290f3fcu,0xe5c02004u},
  {0x290f3ecu,0xe5c03004u},
  {0x290f43cu,0xe59000e4u},
  {0x290f444u,0x15900250u},
  {0x2941134u,0xe2844001u},
  {0x2eaf188u,0xe5943000u|expected_editor_root},
  {0x2eaf18cu,0xe5933000u|expected_root_audio},
  {0x2eaf190u,0xe5930000u|expected_audio_navigator},
  {0x29492a8u,0xe5db1258u},
  {0x29492acu,0xe1a00004u},
  {0x2945d18u,0xe1a05001u},
  {0x2945d24u,0xe5d03258u},
  {0x2945d40u,0xe1530005u},
  {0x2945d54u,0xe3550000u},
  {0x2945d60u,0xe5903250u},
  {0x2945df0u,0xe5c45258u},
  {0x2945de8u,0xe2848030u},
  {0x2945decu,0xe3a03014u},
  {0x2945df4u,0xe3a05001u},
  {0x2945e14u,0xe3a03018u},
  {0x2945e8cu,0xe284006cu},
  {0x2945ea8u,0xe5941250u},
  {0x2943c38u,0xe5991000u},
  {0x2943c40u,0xe12fff33u},
 };
 for(unsigned i=0;i<sizeof words/sizeof words[0];i++){
  const unsigned char *p=guarded_bytes(duplicate_fixture_address(words[i][0]),4);uint32_t v=0;require(p!=NULL,"3.10 Duplicate word guarded");memcpy(&v,p,4);require(v==words[i][1],"3.10 Duplicate native instruction");
 }
 static const uint32_t calls[][3]={
  {0x11e19d0u,0xeb23cc1du,0x1ad4a4cu},
  {0x11e1a10u,0xeb105173u,0x15f5fe4u},
  {0x1ad56f8u,0xeb38e74fu,0x290f43cu},
  {0x1ad5720u,0xeb1318d5u,0x1f9ba7cu},
  {0x1ad5618u,0xeb39cefdu,0x2949214u},
  {0x1ad5428u,0xeb39cf79u,0x2949214u},
  {0x1ad2814u,0xeb132498u,0x1f9ba7cu},
  {0x29492b0u,0xebfff297u,0x2945d14u},
  {0x2945d50u,0xa000037u,0x2945e34u},
  {0x2945d5cu,0x1a000043u,0x2945e70u},
  {0x2945d68u,0x1a00005cu,0x2945ee0u},
  {0x2945dacu,0xeb9b3033u,0x1011e80u},
  {0x2945de4u,0xeb0044ffu,0x29571e8u},
  {0x2945e10u,0xebfff765u,0x2943bacu},
  {0x2945e30u,0xebfff75du,0x2943bacu},
  {0x2945e90u,0xeb811ba2u,0x98cd20u},
  {0x2945ea4u,0xa000007u,0x2945ec8u},
  {0x2945eb0u,0xebffec8bu,0x29410e4u},
  {0x2945ebcu,0xeb9b2fefu,0x1011e80u},
  {0x2945ed8u,0xeb947517u,0xe6333cu},
  {0x2945edcu,0xeaffffc1u,0x2945de8u},
  {0x2945ef4u,0xeaffffaau,0x2945da4u},
 };
 for(unsigned i=0;i<sizeof calls/sizeof calls[0];i++){
  const uint32_t pc=duplicate_fixture_address(calls[i][0]),target=duplicate_fixture_address(calls[i][2]);
  const unsigned char *p=guarded_bytes(pc,4);uint32_t v=0;
  require(p!=NULL,"Duplicate branch guarded");memcpy(&v,p,4);
  uint32_t actual=fixture_branch_target(pc,v);
#ifdef MODEL_FIRMWARE_311012
  if(pc==0x2a14888u){
   const unsigned char *veneer=guarded_bytes(0x2ad8f00u,12);uint32_t w[3]={};
   require(veneer&&actual==0x2ad8f00u,"Duplicate String call uses the observed veneer");
   memcpy(w,veneer,sizeof(w));
   require(w[0]==0xe59fc000u&&w[1]==0xe08ff00cu,"Duplicate String veneer has exact ARM PC-relative shape");
   actual=0x2ad8f0cu+w[2];
  }
#endif
  require((v>>24)==(calls[i][1]>>24)&&actual==target,"Duplicate branch opcode, condition and native target");
 }
 require(SEQ_DUP_BLOCK_TO==0x38&&SEQ_DUP_BLOCK_FROM==0x24&&SEQ_DUP_BLOCK_NAV==0x54&&SEQ_DUP_BLOCK_PROJECT==4&&SEQ_DUP_BLOCK_SPARE==0x50&&SEQ_DUP_BLOCK_NAME==0x4c,"3.10 Confirm six-word ABI");
 require(SEQ_DUP_PROJECT_MANAGER==0xb38&&SEQ_DUP_PROJECT_COUNT==0xb00&&SEQ_DUP_PROJECT_SEQUENCES==0xaf8&&SEQ_DUP_SEQUENCE_SLOT==0x250&&SEQ_DUP_SEQUENCE_USED==0x258&&SEQ_DUP_PROJECT_CURRENT==0xe4,"3.10 Duplicate source fields match native words");
 require(SEQ_DUP_EDITOR_ROOT==expected_editor_root&&SEQ_DUP_ROOT_AUDIO==expected_root_audio&&SEQ_DUP_AUDIO_NAVIGATOR==expected_audio_navigator,"3.10 Duplicate native navigator owner chain");
 /* The copy invokes the native used setter: equal state bypasses the store;
  * differing paths retain native naming and both notifications. No direct
  * STRB substitution is used to infer native execution in this component. */
}
