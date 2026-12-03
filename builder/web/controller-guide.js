/* Illustrations teach gestures only. They never send MIDI or model MPC state.
 * Mapping sources: docs/xtouch-cheatsheet.md, docs/controller-programs.md,
 * mirror-input-core.h and novation-runtime.inc. XL3 geometry follows the
 * Novation-derived 628 x 602 drawing already used by index.html. X-Touch
 * positions follow the current manufacturer top view, product 0808-AAD. */
(() => {
  'use strict';
  const root = document.querySelector('[data-controller-guide]');
  if (!root) return;
  const device = root.dataset.controllerGuide;
  const NS = 'http://www.w3.org/2000/svg';
  const palette = { blue:['#8bc5ff','#25476a'], green:['#80dfa4','#235239'], yellow:['#f1da70','#5e5124'], red:['#ff9696','#642e35'], pink:['#f59ed2','#643252'] };
  const action = (ids, verb, label, color='blue') => ({ids:ids.split(' '),verb,label,color});
  const press = (ids,label,color) => action(ids,'press',label,color);
  const turn = (ids,label) => action(ids,'turn',label);
  const move = (ids,label) => action(ids,'move',label);
  const hold = (ids,label) => action(ids,'hold',label,'pink');
  const step = (title,instruction,result,actions) => ({title,instruction,result,actions});
  const flow = (title,reference,steps) => ({title,reference,steps});
  const xt = [
    flow('Mix tracks','#strips',[
      step('Choose Track','Press Track to return the eight strips to the track mixer.','The scribble strips identify the current eight tracks. Each column controls the track above it.',[press('track','Track')]),
      step('Set volume and pan','Move a track fader for volume. Turn the encoder above it for pan; push the encoder to centre pan.','The example highlights strip 1. The same controls repeat across all eight strips. Master adjusts the master output.',[move('f1 master','Track / master fader'),turn('k1','Track encoder')]),
      step('Select, mute, solo, arm','Press Select to select a track, Mute to mute it, Solo to hear it alone, or Rec to change its record-arm state.','Record arm is available only on tracks that support it. These colours explain the actions; they are not a simulation of the lights.',[press('select1','Select','blue'),press('mute1','Mute','green'),press('solo1','Solo','yellow'),press('rec1','Rec','red')])]),
    flow('Navigate tracks and banks','#strips',[
      step('Move one track','Press either Channel arrow to select the previous or next track.','Channel arrows also change the parent track in Send, Drum Mix, Inputs and Q-Link views.',[press('channelL channelR','Channel arrows')]),
      step('Move eight tracks','In Track view, press either Bank arrow to move to the previous or next bank of eight.','In Drum Mix these become pad banks; in insert editing they become parameter pages; in EQ they choose a Q-Link bank.',[press('bankL bankR','Bank arrows')])]),
    flow('Q-Link banks and mode','#plugins',[
      step('Open Q-Links','Press EQ. Turn the eight encoders to change Q-Links 1-8.','The controls follow the active MPC Q-Link mode and its assignments.',[press('eq','EQ'),turn('k1 k2 k3 k4 k5 k6 k7 k8','Encoders 1-8')]),
      step('Choose the other eight','Press a Bank arrow to switch between Q-Links 1-8 and 9-16.','The same eight encoders now operate the chosen Q-Link bank.',[press('bankL bankR','Bank arrows')]),
      step('Change Q-Link mode','Hold Shift and press a Bank arrow to change the MPC Q-Link mode. Release Shift when finished.','This changes the MPC mode, rather than just moving between the two banks of eight.',[hold('shift','Shift'),press('bankL bankR','Bank arrows')]),
      step('Use the faders','Press Flip to put Q-Links on the faders. Press Flip again to swap back.','Use the eight channel faders for the current Q-Link bank.',[press('flip','Flip'),move('f1 f2 f3 f4 f5 f6 f7 f8','Channel faders')])]),
    flow('Sends and returns','#views',[
      step('Open Sends','Select a track, then press Send.','The selected track is the parent of the send view. MIDI tracks do not provide pan or sends.',[press('select1','Track Select'),press('send','Send')]),
      step('Adjust the mix','Move faders 1-4 for the selected track\'s four sends. Turn encoders 1-4 for the return levels.','The lit Select identifies the parent track. Use Channel arrows to change that track.',[move('f1 f2 f3 f4','Send faders 1-4'),turn('k1 k2 k3 k4','Return encoders 1-4')])]),
    flow('Edit insert effects','#plugins',[
      step('Choose an insert','Press Plug-In, then push an occupied slot\'s encoder, 1-4, to open that insert.','An empty slot opens Add Effect on the MPC. Finish choosing the effect on the MPC.',[press('plugin','Plug-In'),press('k1 k2 k3 k4','Push a slot encoder')]),
      step('Edit parameters','Turn a parameter encoder to adjust it. Push an encoder to toggle a two-state parameter.','Bank arrows move through parameter pages. Press Plug-In to return to the slot list.',[turn('k1 k2 k3 k4 k5 k6 k7 k8','Parameter encoders'),press('bankL bankR','Parameter pages')]),
      step('Bypass an insert','In the slot list, hold Shift and push that slot\'s encoder.','The insert switches between active and bypassed. Release Shift after the press.',[hold('shift','Shift'),press('k1','Push slot encoder')]),
      step('Replace an effect','While editing an insert, hold Shift and press Plug-In.','Replace Effect opens on the MPC. Finish there. Synth instances do not expose parameter pages through this view.',[hold('shift','Shift'),press('plugin','Plug-In')])]),
    flow('Mix drum pads','#views',[
      step('Open Drum Mix','Select a Drum track, then press Aux.','The channel strips now control pads in the selected Drum program. Press Aux again to leave.',[press('select1','Drum track Select'),press('aux','Aux')]),
      step('Mix a pad','Move a fader for pad volume and turn its encoder for pad pan. Press Mute or Solo for that pad.','Pad names, colours, meters, Select and record arm are unavailable in Drum Mix.',[move('f1','Pad volume'),turn('k1','Pad pan'),press('mute1','Pad Mute','green'),press('solo1','Pad Solo','yellow')]),
      step('Reach every pad','Press Bank arrows to move through pads A01-H16. Channel arrows change the parent track.','Each bank places eight pads on the eight strips.',[press('bankL bankR','Pad bank'),press('channelL channelR','Parent track')])]),
    flow('Mixer views and track types','#views',[
      step('Filter the mixer','Choose MIDI Tracks, Audio Tracks, Audio Inst, Busses or Outputs. Global View or User restores all channel types.','These buttons change which channel types appear on the strips.',[press('midi audio audioinst busses outputs global user','Mixer filters')]),
      step('Show returns','Hold Shift and press Aux to show returns.','Release Shift after the press. Aux without Shift opens Drum Mix.',[hold('shift','Shift'),press('aux','Aux')]),
      step('Add a track','Press Inst (Instrument) to open Add Track.','The chooser opens on the MPC; choose the type there.',[press('instrument','Inst')]),
      step('Change a track type','Hold Shift and press Track to open the selected track\'s type chooser.','The chooser opens on the MPC; choose the type there.',[hold('shift','Shift'),press('track','Track')])]),
    flow('Inputs and outputs','#views',[
      step('Open the I/O view','Press Inputs for the selected track.','Faders keep track volume. Unavailable fields show dashes.',[press('inputs','Inputs')]),
      step('Choose routing','Turn encoders 1-8 to step through the available choices.','1 Monitor; 2 MIDI In Port; 3 MIDI In Channel; 4 Send To Track; 5 Audio Out; 6 MIDI Out Port; 7 MIDI Out Channel; 8 Audio In.',[turn('k1 k2 k3 k4 k5 k6 k7 k8','Routing encoders')])]),
    flow('Sampler controls','#sampler',[
      step('Arm the sampler','Configure the input once on MPC Sampler, return to Main, then hold Shift and press Record.','Arm waits for the configured threshold. Keep Shift held to see sampler state on the transport LEDs.',[hold('shift','Shift'),press('record','Record','red')]),
      step('Start immediately','Hold Shift and press Play to start an armed sampler immediately.','Armed lights Record; recording lights Record and Play. This does not change sequencer Record.',[hold('shift','Shift'),press('play','Play','green')]),
      step('Stop and keep or discard','Hold Shift and press Stop. Finish with the native Keep/Discard dialog on MPC.','Stop also cancels an armed sampler. Release Shift for ordinary transport. Leaving the native Sampler page still invokes its normal stop.',[hold('shift','Shift'),press('stop','Stop')])]),
    flow('Playback and recording','#transport',[
      step('Play and stop','Press Play to start from the current position. Press Stop to stop; press it again while stopped to return to the start.','Rewind and Fast Fwd move by beats. Hold either to repeat.',[press('play','Play','green'),press('stop','Stop'),press('rew ff','Rewind / Fast Fwd')]),
      step('Record, loop, click','Record toggles MPC recording. Cycle switches looping; Click switches the metronome.','The X-Touch position display follows bars, beats and ticks.',[press('record','Record','red'),press('cycle','Cycle'),press('click','Click')])]),
    flow('Jog and Grid note selection','#jog',[
      step('Scrub through time','With Scrub lit, turn the jog wheel to move by beats. Hold Shift while turning to move by ticks.','Scrub is the default after project load or controller reconnect. A hard flick may keep moving briefly.',[press('scrub','Scrub'),hold('shift','Shift (ticks)'),turn('jog','Jog wheel')]),
      step('Use the data wheel','Press Scrub so its LED is off. Turn the jog wheel to step the selected MPC control.','In the Grid, hold Shift and turn the jog wheel to select the previous or next note.',[press('scrub','Scrub off'),hold('shift','Shift (Grid notes)'),turn('jog','Jog wheel')]),
      step('Use the cursor keys','In scrub mode, the arrows move the cursor; Zoom switches them to zoom controls.','In data-wheel mode, Up/Down step values and Left/Right select controls. Zoom has no action there.',[press('up down left right zoom','Cursor / Zoom cluster')])]),
    flow('Save, undo and automation','#transport',[
      step('Save your work','Press Save. Press Undo to undo the last action.','An unnamed project opens the normal MPC save dialog. Enter and Cancel work where MPC popups accept them.',[press('save','Save'),press('undo','Undo'),press('enter cancel','Enter / Cancel')]),
      step('Redo','Hold Shift and press Undo to redo.','Release Shift after the press.',[hold('shift','Shift'),press('undo','Undo')]),
      step('Choose automation','Press Read/Off for Automation Read, Write for Automation Write, or Group for Automation Off.','Use the labelled button for the mode you want.',[press('read write group','Automation buttons')])]),
    flow('Faders and strip displays','#strips',[
      step('Swap controls','Press Flip to exchange fader and encoder assignments in the current view.','In insert parameter pages, parameters move to faders and track volumes move to encoders.',[press('flip','Flip')]),
      step('Motor movement','Hold Shift and press Flip to turn motor faders on or off.','Release Shift after the press.',[hold('shift','Shift'),press('flip','Flip')]),
      step('Names or values','Press Name/Value to switch the scribble strips between names and values.','Editing a control briefly displays its value.',[press('name','Name/Value')])])
  ];
  const mixerMode = step('Choose DAW Mixer','Press Mode, choose the button labelled DAW Mixer, then press Mode again.','The illustration highlights Mode. Use the labels shown on the XL3 to choose its mode.',[press('mode','Mode')]);
  const controlMode = step('Choose DAW Control','Press Mode, choose the button labelled DAW Control, then press Mode again.','The top eight encoders control the selected Q-Link or effect page. The middle and bottom rows are unassigned.',[press('mode','Mode')]);
  const xl = [
    flow('Track volume and pan','#mixer',[mixerMode,
      step('Mix the eight tracks','Move a fader to set its track\'s volume. Turn the bottom encoder in the same column to pan.','Faders use pickup: cross the current MPC value before the fader takes control. Encoders act relatively.',[move('f1','Track fader'),turn('k17','Bottom encoder')]),
      step('Change track banks','Press the Track arrows to move to the previous or next eight tracks.','The display labels and controls follow the current bank.',[press('trackL trackR','Track arrows')])]),
    flow('Select, mute, solo and arm','#mixer',[mixerMode,
      step('Solo a track','Press Solo/Arm until the upper row is in Solo mode, then press a track button in that row.','The upper row toggles Solo for the eight tracks.',[press('soloarm','Choose Solo'),press('upper1','Track Solo','yellow')]),
      step('Arm a track','Press Solo/Arm until the upper row is in Record Arm mode, then press a track button in that row.','Record arm is available only for supported tracks.',[press('soloarm','Choose Record Arm'),press('upper1','Track Arm','red')]),
      step('Mute a track','Press Mute/Select until the lower row is in Mute mode, then press a track button in that row.','The lower row toggles Mute for the eight tracks.',[press('muteselect','Choose Mute'),press('lower1','Track Mute','green')]),
      step('Select a track','Press Mute/Select until the lower row is in Select mode, then press the track button in that row.','The selected MPC track changes. Hardware selection LEDs are green; blue here identifies the Select action.',[press('muteselect','Choose Select'),press('lower1','Track Select','blue')]),
      step('Select with Shift','Hold Shift and press a track\'s lower-row button.','A Drum track opens its Pad mixer. Any other track returns to Track mixing. While Shift is held, the lower row represents tracks.',[hold('shift','Shift'),press('lower1','Track lower button','blue')])]),
    flow('Track sends','#mixer',[mixerMode,
      step('Send 1 and Send 2','Turn the top encoder for Send 1. Turn the middle encoder for Send 2 of the same track.','These are the two send rows in DAW Mixer. Unavailable controls stay dark.',[turn('k1','Top row: Send 1'),turn('k9','Middle row: Send 2')])]),
    flow('Q-Link banks and mode','#qlinks',[controlMode,
      step('Choose a bank','Use the Page arrows to select Q-Links 1-8 or Q-Links 9-16.','The Page arrows cycle through two Q-Link banks, followed by four effect-slot pages.',[press('pageUp pageDown','Page arrows')]),
      step('Turn Q-Links','Turn the top row of eight encoders for the selected Q-Link bank. Choose Q-Link mode and assignments on the MPC.','The display shows Q-Link numbers and current values. Page arrows do not change the MPC Q-Link mode.',[turn('k1 k2 k3 k4 k5 k6 k7 k8','Top eight encoders')])]),
    flow('Insert effect parameters','#qlinks',[controlMode,
      step('Choose an effect page','Use Page arrows past the two Q-Link banks to reach effect slots 1-4.','There is one page per effect slot, in the current MPC context.',[press('pageUp pageDown','Page arrows')]),
      step('Edit the effect','Turn the top row to change the first eight available parameters.','The display shows available parameter names and values. Faders retain the current Track or Pad mixer target.',[turn('k1 k2 k3 k4 k5 k6 k7 k8','Top eight encoders')])]),
    flow('Open the Drum Pad mixer','#pads',[mixerMode,
      step('Choose the Drum track','Hold Shift and press the Drum track\'s lower-row button.','The selected Drum program becomes the Pad mixer target.',[hold('shift','Shift'),press('lower1','Drum track lower button','blue')]),
      step('Return to Track mixing','Hold Shift and press Solo/Arm to switch between Track and Pad mixing.','This requires a selected Drum program. Returning to Track mixing restores the previous Solo/Arm and Mute/Select choices.',[hold('shift','Shift'),press('soloarm','Solo/Arm')])]),
    flow('Mix and bank drum pads','#pads',[
      step('Start in Pad mixing','In DAW Mixer, hold Shift and press the Drum track\'s lower-row button. Then release Shift.','Pad mixing follows the selected Drum program.',[hold('shift','Shift'),press('lower1','Drum track lower button','blue')]),
      step('Set pad volume and pan','Move a fader for pad volume. Turn the bottom encoder for pad pan.','The top and middle encoder rows have no pad sends. Pad selection and record arm are unavailable.',[move('f1','Pad fader'),turn('k17','Pad pan')]),
      step('Solo and mute pads','Press an upper-row button for Solo or a lower-row button for Mute.','In Pad mixing these rows always control Solo and Mute.',[press('upper1','Pad Solo','yellow'),press('lower1','Pad Mute','green')]),
      step('Reach all 128 pads','Press Track arrows to bank through pads A01-H16, eight at a time.','Fader labels identify the pads. Q-Link and effect pages remain accessible in DAW Control.',[press('trackL trackR','Pad bank arrows')])]),
    flow('Sampler controls','#sampler',[
      step('Idle: arm','Configure the input once on MPC Sampler and return to Main. Hold Shift and tap Record to arm.','Record is white while idle. Armed lights Record red. The threshold can start recording automatically.',[hold('shift','Shift'),press('record','Record','red')]),
      step('Armed: start','While armed, hold Shift and tap Record again to start immediately. Shift + Play is also an explicit Start.','Use the lights: if the threshold already started recording, the next Shift + Record stops it.',[hold('shift','Shift'),press('record','Record','red')]),
      step('Recording: stop','While recording, hold Shift and tap Record to stop. Keep or discard the sample on the MPC.','During recording, Play is green and Record pulses red. Finalizing or unavailable lights both off and refuses another phase. Release Shift for ordinary transport.',[hold('shift','Shift'),press('record','Record','red')])]),
    flow('Playback and recording','#mixer',[
      step('Play, pause, resume','Press Play to start playback. Press it again to pause in place, and again to resume.','Play does not perform a separate return-to-start gesture.',[press('play','Play','green')]),
      step('Record','Press Record to control MPC transport recording.','Track record arm is a separate action on the upper button row in Track mixing.',[press('record','Record','red')])]),
    flow('Preview a control and read feedback','#feedback',[
      step('Preview without editing','Hold Shift and turn a control to preview its name and value.','An unavailable encoder shows a dash. Release Shift before editing the value.',[hold('shift','Shift'),turn('k1','Example encoder')]),
      step('Read the display','Turn an available encoder or move a fader to see its name and value on the XL3 display.','Values use a 0-127 scale and follow changes on the MPC. Knob lights indicate availability, not a value ring.',[turn('k1','Example encoder'),move('f1','Example fader')])])
  ];

  /* X-Touch Mini and Launchpad steps follow docs/controller-programs.md and the
   * accepted walkthroughs in mini-guide.html and launchpad-guide.html. Launchpad
   * pad colours use that page's LED rules; they are examples, not live state. */
  palette.mint=['#8ce6cc','#1d3b33'];
  const fx=(a,effect)=>Object.assign(a,{effect});
  const st=(s,start,end,release)=>Object.assign(s,{start,end,release});
  const tap=(ids,label,color='mint')=>Object.assign(press(ids,label,color),{say:'Tap'});
  const merge=(...effects)=>{const o={};effects.filter(Boolean).forEach(e=>Object.entries(e).forEach(([k,v])=>{o[k]=v&&typeof v==='object'?Object.assign({},o[k],v):v;}));return o;};
  const n8=[1,2,3,4,5,6,7,8];
  const row=(prefix,values)=>Object.fromEntries(values.map((v,i)=>[prefix+(i+1),v]));
  const only=(prefix,n)=>row(prefix,n8.map(i=>i===n));
  const trackNames=offset=>n8.map(i=>'Track '+(i+offset));

  // X-Touch Mini. Held menus overlay the top row (olabels/olit) until the Layer button is released.
  const MENU_A=['Volume','Pan','Q-Links|1-8','Q-Links|9-16','Sends','Inserts','Save','Add Track'];
  const MENU_B=['Select','Mute','Solo','Record','—','—','—','—'];
  const menuA=n=>({olabels:row('top',MENU_A),olit:only('top',n)});
  const menuB=n=>({olabels:row('top',MENU_B),olit:only('top',n)});
  const knobLabels=f=>({labels:row('k',n8.map(f))});
  const QLINKS=knobLabels(i=>'Q-Link '+i), SENDS=knobLabels(i=>i<5?'Send '+i:'Return '+(i-4)), SLOTS=merge(knobLabels(i=>i<5?'Slot '+i:''),{rings:'off'}), PARAMS=knobLabels(i=>'Param '+i);
  const SAMPLER=lit=>({olabels:row('bottom',['Undo|off','Redo|off','Rewind|off','Forward|off','Loop|off','Stop|sampler','Start|sampler','Arm|sampler']),olit:Object.assign(row('bottom',n8.map(()=>false)),lit)});
  const holdA=n=>fx(hold('layerA','A'),menuA(n)), holdB=n=>fx(hold('layerB','B'),menuB(n));
  const mini=[
    flow('Mix tracks','#knobs',[
      step('Set track volume','Turn a knob to set that track\'s volume. Volume is the knob mode after a reconnect.','The ring follows the MPC value, including touchscreen changes. Unavailable targets are dark.',[turn('k1','Knob 1')]),
      step('Select a track','Push a knob in Volume or Pan mode to select that track.','The track is selected and its level stays unchanged. In Select mode, that track\'s top button lights.',[fx(press('k3','Push knob 3'),{lit:only('top',3)})]),
      step('Set the master level','Move the fader.','The master fader always controls master output.',[move('master','Master fader')])]),
    flow('Choose the knob mode','#layers',[
      step('Open the knob menu','Hold A. The top row becomes the knob menu, with the current mode lit.','Buttons 1-6 choose a knob mode, 7 saves and 8 adds a track. Releasing A restores the track buttons.',[holdA(1)]),
      step('Choose Pan','Hold A and tap Pan, the second top button.','The knobs now control pan. Release A to return the top row to track controls. A menu choice never also advances the cycle.',[holdA(1),fx(press('top2','Pan'),{olit:only('top',2),rings:'pan'})]),
      step('Cycle with a tap','Tap A to step to the next knob mode.','Volume → Pan → Q-Links 1-8 → Q-Links 9-16 → Sends → Inserts → Volume. A bare tap changes mode on release.',[fx(press('layerA','A'),{rings:'pan'})])]),
    flow('Choose the track-button mode','#layers',[
      step('Open the button menu','Hold B. The top row becomes the track-button menu, with the current mode lit.','Select, Mute, Solo and Record are buttons 1-4; positions 5-8 have no action. Releasing B restores the track buttons.',[holdB(1)]),
      step('Choose Mute','Hold B and tap Mute, the second top button.','The top buttons now mute tracks, and muted tracks light. The knobs keep their mode.',[holdB(1),fx(press('top2','Mute','green'),{olit:only('top',2),lit:only('top',0)})]),
      step('Cycle with a tap','Tap B to step to the next track-button mode.','Select → Mute → Solo → Record → Select. This changes the top track buttons, not the knobs.',[fx(press('layerB','B'),{lit:only('top',0)})])]),
    flow('Select, mute, solo or arm tracks','#transport',[
      step('Select a track','In Select mode, press a top button to select that track.','The lit button is the selected track. The top row addresses the current eight-track bank, even while the knobs control Q-Links, Sends or Inserts.',[fx(press('top3','Track 3'),{lit:only('top',3)})]),
      step('Choose Record mode','Hold B and tap Record, the fourth top button.','The top buttons now arm tracks for recording.',[holdB(1),fx(press('top4','Record','red'),{olit:only('top',4),lit:only('top',0)})]),
      st(step('Arm a track','Release B, then press a top button to arm that track.','Armed tracks light. The bottom-row Record button controls transport recording. Missing or unsupported tracks stay dark.',[fx(press('top3','Track 3','red'),{lit:{top3:true}})]),{lit:only('top',0)})]),
    flow('Play Q-Links','#knobs',[
      step('Choose Q-Links 1-8','Hold A and tap Q-Links 1-8, the third top button.','The knobs now edit the first eight Q-Links in the current page\'s order. Q-Links 9-16 is the fourth button.',[holdA(1),fx(press('top3','Q-Links 1-8'),merge({olit:only('top',3)},QLINKS))]),
      st(step('Turn the Q-Links','Turn the knobs.','Each knob edits MPC\'s current Q-Link assignment; pushing has no action. In Screen mode, banks follow the page\'s row or column direction.',[turn('k1 k2 k3 k4 k5 k6 k7 k8','Knobs 1-8')]),QLINKS),
      st(step('Change the Q-Link mode','Hold A and press Rewind or Forward.','MPC moves to the previous or next native Q-Link mode.',[holdA(3),press('bottom3 bottom4','Rewind / Forward')]),QLINKS)]),
    flow('Set sends','#knobs',[
      step('Choose Sends','Hold A and tap Sends, the fifth top button.','Knobs 1-4 become the selected track\'s sends; knobs 5-8 are return volumes.',[holdA(1),fx(press('top5','Sends'),merge({olit:only('top',5)},SENDS))]),
      st(step('Turn sends and returns','Turn knobs 1-4 for sends and 5-8 for the matching returns.','Pushing does nothing in Sends.',[turn('k1 k2 k3 k4','Sends 1-4'),turn('k5 k6 k7 k8','Returns 1-4')]),SENDS)]),
    flow('Edit insert effects','#knobs',[
      step('Choose Inserts','Hold A and tap Inserts, the sixth top button.','Knobs 1-4 stand for the selected track\'s four insert slots.',[holdA(1),fx(press('top6','Inserts'),merge({olit:only('top',6)},SLOTS))]),
      st(step('Open a slot','Push knob 1-4 to open that insert.','An empty slot opens MPC\'s chooser; finish it on the MPC. Inside a slot, all eight knobs edit its current parameter page.',[fx(press('k1 k2 k3 k4','Push a slot knob'),merge(PARAMS,{rings:'vol'}))]),SLOTS),
      st(step('Edit parameters','Turn the knobs to edit the open insert.','Push toggles two-state values. Choose Inserts again to return to the four-slot list.',[turn('k1 k2 k3 k4 k5 k6 k7 k8','Parameter knobs')]),PARAMS),
      st(step('Change parameter page','Hold A and press Rewind or Forward.','The knobs move to the previous or next parameter page.',[holdA(6),press('bottom3 bottom4','Rewind / Forward')]),PARAMS)]),
    flow('Change track bank','#navigate',[
      step('Next eight tracks','Hold B and press Forward. Hold B and press Rewind to go back.','The knobs and top buttons move to tracks 9-16, in every knob mode.',[holdB(1),fx(press('bottom4','Forward'),{labels:Object.assign(row('k',trackNames(8)),row('top',trackNames(8))),lit:only('top',0)})])]),
    flow('Transport and undo','#transport',[
      step('Play and stop','Press Play to start. Press Stop to stop; press it again while stopped to return to the start.','Loop, playback and recording lights describe MPC state.',[fx(press('bottom7','Play','green'),{lit:{bottom7:true}}),fx(press('bottom6','Stop'),{lit:{bottom7:false}})]),
      step('Record','Press the bottom Record button.','Bottom-row Record controls MPC transport recording; the top row\'s Record mode arms tracks.',[fx(press('bottom8','Record','red'),{lit:{bottom8:true}})]),
      step('Move and loop','Press Rewind or Forward to move by beats; hold to repeat. Press Loop to switch looping.','The bottom row keeps these functions in every knob and button mode.',[press('bottom3 bottom4','Rewind / Forward'),fx(press('bottom5','Loop'),{lit:{bottom5:true}})]),
      step('Undo and redo','Press Undo, or Redo to restore what you undid.','Undo and Redo are the first two bottom buttons.',[press('bottom1','Undo'),press('bottom2','Redo')])]),
    flow('Save or add a track','#layers',[
      step('Save the project','Hold A and tap Save, the seventh top button.','Save uses MPC\'s normal naming dialog when a project needs a name.',[holdA(1),press('top7','Save')]),
      step('Add a track','Hold A and tap Add Track, the eighth top button.','MPC\'s Add Track chooser opens; pick the track type on the MPC.',[holdA(1),press('top8','Add Track')])]),
    flow('Sample with A+B held','#sampler',[
      step('Arm the sampler','Set the input once on MPC Sampler, then return to Main. Hold A, also hold B, and press the bottom Record button.','Arm waits for the input threshold. With both held, the top row keeps the A menu and the other bottom buttons are off.',[holdA(1),fx(hold('layerB','B'),SAMPLER({bottom6:true})),fx(press('bottom8','Record: Arm','red'),{olit:{bottom6:false,bottom8:true}})]),
      step('Start immediately','Keep A and B held and press Play.','Recording starts at once; Record and Play light.',[holdA(1),fx(hold('layerB','B'),SAMPLER({bottom8:true})),fx(press('bottom7','Play: Start','green'),{olit:{bottom7:true}})]),
      step('Stop','Keep A and B held and press Stop. Finish Keep or Discard on the MPC.','Stop also cancels an armed sampler. Release A and B for ordinary transport; sequencer Record is unchanged.',[holdA(1),fx(hold('layerB','B'),SAMPLER({bottom7:true,bottom8:true})),fx(press('bottom6','Stop'),{olit:{bottom6:true,bottom7:false,bottom8:false}})])])
  ];

  // Launchpads. Pad codes: r ready, p playing, q queued, rec recording, qrec queued recording,
  // qs queued stop, src copy source, ack accepted edit. Row 0 is Arrangement on the first page.
  function lpFlows(v) {
    const pro=v==='pro', by=(a,b)=>pro?a:b;
    const copyHold=()=>by(hold('duplicate','Duplicate'),hold('custom','Custom'));
    const stopHold=()=>by(hold('projects','Projects'),hold('capture','Capture MIDI'));
    const clearHolds=()=>by([hold('clear','Clear')],[hold('custom','Custom'),hold('capture','Capture MIDI')]);
    const editHolds=()=>by([hold('shift','Shift'),hold('duplicate','Duplicate')],[hold('session','Session'),hold('custom','Custom')]);
    const copyName=by('Duplicate','Custom'), stopName=by('Projects (or Stop Clip)','Capture MIDI'), clearName=by('Clear','Custom and Capture MIDI together'), editName=by('Shift and Duplicate','Session and Custom');
    return [
      flow('Launch clips and rows','#launch-clip',[
        st(step('Launch a clip','Start in Session. Tap a clip pad.','The clip flashes while queued, then pulses white while playing. MPC follows its launch quantization; pressing a playing clip follows its Launch Mode: Trigger restarts, Toggle stops.',[fx(tap('p11','Clip pad'),{pads:'1,1:q'})]),{pads:'1,1:r'},{pads:'1,1:p'}),
        st(step('Launch a row','Tap the scene button at the right end of a row.','That row launches across tracks, including tracks beyond the visible eight.',[fx(tap('s1','Scene button'),{pads:'1,0:q 1,1:q 1,2:q',scenes:'1:ql'})]),{pads:'1,0:r 1,1:r 1,2:r'},{pads:'1,0:p 1,1:p 1,2:p',scenes:'1:'})]),
      flow('Record a clip','#record',[
        st(step('Start recording','Arm the track first. Hold Session, then tap an empty slot in a numbered scene.','The slot flashes red while queued, then pulses red while recording. Arrangement is not a recordable slot.',[hold('session','Session'),fx(tap('p11','Empty slot','red'),{pads:'1,1:qrec'})]),null,{pads:'1,1:rec'}),
        st(step('Finish the clip','Hold Session and tap the recording clip again.','MPC keeps its launch quantization, fixed length and Record To settings. Finishing can continue playback or overdubbing.',[hold('session','Session'),tap('p11','Recording clip')]),{pads:'1,1:rec'},{pads:'1,1:p'})]),
      flow('Stop playback','#stop-clip',[
        st(step('Stop a track','Hold '+stopName+', then tap any slot in the track you want to stop.','The track stops and its queued clip transition is cancelled.',[stopHold(),fx(tap('p11','Slot in the track'),{pads:'1,1:qs'})]),{pads:'1,1:p'},{pads:'1,1:r'}),
        st(step('Stop a scene','Hold '+stopName+', then tap the scene button.','The tracks playing or queued in that scene stop, including offscreen ones; other tracks keep playing.',[stopHold(),fx(tap('s1','Scene button'),{scenes:'1:qs',pads:'1,0:qs 1,1:qs'})]),{pads:'1,0:p 1,1:q'},{pads:'1,0:r 1,1:r',scenes:'1:'})]),
      flow('Copy clips and rows','#copy-clip',[
        st(step('Copy a clip','Keep '+copyName+' held. Tap the clip to copy, then an empty destination.','The source flashes yellow while selected, and the copy flashes white when MPC accepts it. Keep holding to paste again; releasing ends the selection. Choosing a clip to copy does not launch it.',[copyHold(),fx(tap('p11','Source clip','yellow'),{pads:'1,1:src'}),fx(tap('p31','Empty destination'),{pads:'3,1:ack'})]),{pads:'1,1:r'},{pads:'3,1:r'},{pads:'1,1:r'}),
        st(step('Copy a row','Keep '+copyName+' held. Tap the source scene button, then the destination scene button.','MPC copies the complete row, including offscreen tracks. Row paste can replace an occupied row. Keep holding for repeated pastes.',[copyHold(),fx(tap('s1','Source scene','yellow'),{scenes:'1:src'}),fx(tap('s3','Destination scene'),{scenes:'3:ack'})]),{pads:'1,0:r 1,1:r 1,2:r 3,0:r 3,1:r 3,2:r'},{scenes:'3:'},{scenes:'1:'})]),
      flow('Delete clips and rows','#delete-clip',[
        st(step('Delete a clip','Hold '+clearName+', then tap the clip.','The clip is removed; the track and other clips remain. Undo restores it.',[...clearHolds(),fx(tap('p11','Clip'),{pads:'1,1:ack'})]),{pads:'1,1:r'},{pads:'1,1:'}),
        st(step('Delete a row','Hold '+clearName+', then tap the scene button.','The row is removed rather than emptied, and the rows below move up. Undo restores it.',[...clearHolds(),fx(tap('s2','Scene button'),{scenes:'2:ack'})]),{pads:'1,0:r 2,0:r 3,0:r'},{pads:'3,0:',scenes:'2:'})]),
      flow('Undo and redo','#undo',[
        st(step('Undo',by('Hold Shift and press Record Arm (Undo).','Hold Capture MIDI, without Custom, and press Left.'),'The last edit is undone: here, a deleted clip comes back.'+by('',' With Custom held, the arrows page instead.'),by([hold('shift','Shift'),press('recarm','Record Arm (Undo)')],[hold('capture','Capture MIDI'),press('left','Left')])),{pads:'1,1:'},{pads:'1,1:r'}),
        st(step('Redo',by('Hold Shift and press Mute (Redo).','Hold Capture MIDI, without Custom, and press Right.'),'The undone edit is applied again: here, the clip is deleted again.',by([hold('shift','Shift'),press('mute','Mute (Redo)')],[hold('capture','Capture MIDI'),press('right','Right')])),{pads:'1,1:r'},{pads:'1,1:'})]),
      flow('Double a clip','#double-events',[
        st(step('Double a clip','Hold '+editName+', then tap the clip.','The clip extends to twice its active length and repeats its notes or audio regions. With looping on, MPC doubles the loop window. Copy first to keep the original.',[...editHolds(),fx(tap('p11','Clip'),{pads:'1,1:ack'})]),{pads:'1,1:r'},{pads:'1,1:r'})]),
      flow('Insert & Capture','#insert-capture',[
        st(step('Capture playing clips','Hold '+editName+', then tap the scene button of the row to insert before.','MPC inserts a new row there and copies the currently playing clips into it. The new row does not launch automatically.',[...editHolds(),fx(tap('s1','Scene button'),{scenes:'1:ack'})]),{pads:'1,0:r 1,1:r 1,2:r 3,0:p 3,1:p 3,2:p'},{pads:'2,0:r 2,1:r 2,2:r 3,0: 3,1: 3,2: 4,0:p 4,1:p 4,2:p',scenes:'1:'})]),
      pro&&flow('Quantize a clip','#quantize',[
        st(step('Quantize','Hold Quantise, then tap the clip.','MPC applies its current Timing Correct settings, as for its Do It. When Timing Correct is off, events stay unchanged.',[hold('quantise','Quantise'),fx(tap('p11','Clip'),{pads:'1,1:ack'})]),{pads:'1,1:r'},{pads:'1,1:r'})]),
      flow('Move to other tracks or rows',null,[
        step('Page tracks and rows','Press Left or Right to page tracks, and Up or Down to page rows.','The first page shows Arrangement, then scenes 1-7; the next page starts at scene 8. Each Launchpad keeps its own view.',[press('left right','Left / Right'),press('up down','Up / Down')])]),
      flow('Sample with the page closed','#sampler',pro?[
        step('Arm the sampler','Set the input once on MPC Sampler, then return to Main. Hold Shift and press Record on the left.','Arm waits for the input threshold. While Shift is held, Stop Clip lights at idle, Record while armed, and Record + Play while recording.',[hold('shift','Shift'),press('record','Record','red')]),
        step('Start immediately','Hold Shift and press Play.','Recording starts at once.',[hold('shift','Shift'),press('play','Play','green')]),
        step('Stop','Hold Shift and press Stop Clip. Keep or discard the sample on the MPC.','Stop also cancels an armed sampler. Release Shift for ordinary transport. Shift with Record Arm and Mute keeps Undo and Redo.',[hold('shift','Shift'),press('stopclip','Stop Clip')])]:[
        st(step('Arm the sampler','Set the input once on MPC Sampler, then return to Main. Tap Custom for a mixer page, hold Capture MIDI and press Record Arm.','Arm waits for the input threshold. Session and Step views keep their existing Capture gestures. Mixer pad lights are left out here.',[press('custom','Custom'),hold('capture','Capture MIDI'),press('s7','Record Arm','red')]),{pads:'all:',labels:{s5:'Mute',s6:'Solo',s7:'Rec|Arm'}}),
        st(step('Start immediately','On a mixer page, hold Capture MIDI and press Mute.','Mute starts recording at once; outside the sampler it is ordinary Play.',[hold('capture','Capture MIDI'),press('s5','Mute','green')]),{pads:'all:',labels:{s5:'Mute',s6:'Solo',s7:'Rec|Arm'}}),
        st(step('Stop','On a mixer page, hold Capture MIDI and press Solo. Keep or discard the sample on the MPC.','Solo stops or cancels; outside the sampler it is ordinary Stop.',[hold('capture','Capture MIDI'),press('s6','Solo')]),{pads:'all:',labels:{s5:'Mute',s6:'Solo',s7:'Rec|Arm'}})])
    ].filter(Boolean);
  }

  /* Drawing */
  function el(tag,attrs={},parent) { const e=document.createElement(tag); Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v)); if(parent)parent.append(e);return e; }
  function svgEl(tag,attrs={},parent) { const e=document.createElementNS(NS,tag); Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v)); if(parent)parent.append(e);return e; }
  function text(x,y,value,parent,cls='',lh=11) { const e=svgEl('text',{x,y,class:cls},parent);String(value).split('|').forEach((line,i)=>{const s=svgEl('tspan',{x,dy:i?lh:0},e);s.textContent=line;});return e; }
  const controls=new Map();
  function control(id) { const c=controls.get(id); if(!c) throw new Error('Unknown guide control: '+id); return c; }
  function register(id,c,label) { controls.set(id,c); c.def=label; c.cur=label; c.shown=label; if(c.setLabel)c.setLabel(label); return c; }
  // Rectangular or round button. o: round, led, base (extra classes), cls, ty/ty2/lh (label placement).
  function key(id,label,x,y,w=43,h=25,o={}) {
    const g=svgEl('g',{'data-control':id,class:o.base||''},hardware), round=!!o.round, faceClass=o.led?'led-face':'control-face';
    if(round) svgEl('circle',{cx:x,cy:y,r:w+5,class:'control-halo'},g); else svgEl('rect',{x:x-3,y:y-3,width:w+6,height:h+6,rx:5,class:'control-halo'},g);
    const body=svgEl('g',{class:'control-body'},g);
    const face=round?svgEl('circle',{cx:x,cy:y,r:w,class:faceClass},body):svgEl('rect',{x,y,width:w,height:h,rx:4,class:faceClass},body);
    if(o.led) face.setAttribute('fill','#20252b');
    const labels=svgEl('g',{},body), cx=round?x:x+w/2, cy=round?y:y+h/2, cls=o.cls||(!round&&w<41?'control-label compact':'control-label');
    const c={g,body,face,base:o.base||'',box:round?[x-w-5,y-w-5,2*w+10,2*w+10]:[x-3,y-3,w+6,h+6]};
    // Scene buttons show a large arrow; a printed word uses the small label style.
    c.setLabel=v=>{labels.replaceChildren();if(!v)return;const arrow=o.scene&&v==='>';text(cx,cy+(arrow?7:String(v).includes('|')?(o.ty2??-2):(o.ty??4)),v,labels,arrow?'lp-scene':cls,o.lh||11);};
    return register(id,c,label);
  }
  function knob(id,x,y,label,radius=19) {
    const g=svgEl('g',{'data-control':id},hardware);
    svgEl('circle',{cx:x,cy:y,r:radius+6,class:'control-halo'},g);
    const body=svgEl('g',{class:'control-body'},g);
    svgEl('circle',{cx:x,cy:y,r:radius,class:'knob-face'},body);
    svgEl('line',{x1:x,y1:y-radius+4,x2:x,y2:y-radius+13,class:'knob-mark'},body);
    text(x,y+radius+19,label,g,'minor');
    return register(id,{g,body,base:'',box:[x-radius-6,y-radius-6,2*radius+12,2*radius+30]});
  }
  function fader(id,x,y,height=160,label='') {
    const g=svgEl('g',{'data-control':id},hardware);
    svgEl('rect',{x:x-21,y:y-5,width:42,height:height+10,rx:5,class:'control-halo'},g);
    svgEl('rect',{x:x-3,y,width:6,height,rx:3,class:'slot'},g);
    for(let k=0;k<9;k++)svgEl('line',{x1:x-16,x2:x-9,y1:y+k*height/8,y2:y+k*height/8,stroke:'#68707b'},g);
    const body=svgEl('g',{class:'control-body'},g);
    svgEl('rect',{x:x-16,y:y+height*.37,width:32,height:22,rx:3,class:'cap'},body);
    svgEl('line',{x1:x-12,x2:x+12,y1:y+height*.37+11,y2:y+height*.37+11,stroke:'#15181c','stroke-width':2},body);
    if(label)text(x,y+height+20,label,g,'minor');
    return register(id,{g,body,base:'',box:[x-21,y-5,42,height+(label?32:10)],travel:height});
  }
  function miniKnob(id,x,y,label) {
    const g=svgEl('g',{'data-control':id},hardware);
    svgEl('circle',{cx:x,cy:y,r:41,class:'control-halo'},g);
    const dots=[];for(let i=0;i<11;i++){const a=(-220+i*26)*Math.PI/180;dots.push(svgEl('circle',{cx:x+34*Math.cos(a),cy:y+34*Math.sin(a),r:2.8,class:'ring-dot'},g));}
    const body=svgEl('g',{class:'control-body'},g);
    svgEl('circle',{cx:x,cy:y,r:25,class:'mini-knob'},body);
    svgEl('line',{x1:x,y1:y-21,x2:x,y2:y-9,class:'knob-mark'},body);
    const name=svgEl('text',{x,y:y+53,class:'mini-klabel'},g);
    return register(id,{g,body,dots,base:'',box:[x-43,y-43,86,108],setLabel:v=>{name.textContent=v;}},label);
  }
  function miniKey(id,label,x,y,index,w=80,h=44) {
    const g=svgEl('g',{'data-control':id},hardware);
    svgEl('rect',{x:x-w/2-4,y:y-4,width:w+8,height:h+8,rx:10,class:'control-halo'},g);
    if(index)svgEl('text',{x,y:y-9,class:'mini-index'},g).textContent=String(index);
    const body=svgEl('g',{class:'control-body'},g);
    svgEl('rect',{x:x-w/2,y,width:w,height:h,rx:7,class:'mini-face'},body);
    const main=svgEl('text',{x,class:'mini-label'},body), sub=svgEl('text',{x,y:y+36,class:'mini-sub'},body);
    const setLabel=v=>{const [a,b='']=String(v).split('|');main.textContent=a;main.setAttribute('y',y+(b?22:28));sub.textContent=b;};
    return register(id,{g,body,base:'',box:[x-w/2-4,y-4-(index?16:0),w+8,h+8+(index?16:0)],setLabel},label);
  }
  function drawXL3() {
    svgEl('rect',{x:2,y:2,width:624,height:598,rx:14,class:'shell'},hardware);
    text(185,30,'LAUNCH CONTROL XL 3',hardware,'device-name');
    svgEl('rect',{x:20,y:50,width:76,height:44,rx:3,class:'scribble'},hardware);text(58,75,'DISPLAY',hardware,'minor');
    text(55,123,'PAGE',hardware,'minor');key('pageUp','Up',24,134,30,24);key('pageDown','Dn',60,134,30,24);
    text(55,198,'TRACK',hardware,'minor');key('trackL','<',24,209,30,24);key('trackR','>',60,209,30,24);
    key('record','Record',24,292,64,30);key('play','Play',24,330,64,30);key('shift','Shift',24,397,64,30);key('mode','Mode',24,435,64,30);
    key('soloarm','Solo|Arm',24,497,64,37);key('muteselect','Mute|Select',24,548,64,37);
    [147,207,267,328,389,450,511,572].forEach((x,i)=>{
      [73,150,226].forEach((y,r)=>knob('k'+(r*8+i+1),x,y,String(i+1)));
      fader('f'+(i+1),x,298,165);key('upper'+(i+1),String(i+1),x-24,497,48,37);key('lower'+(i+1),String(i+1),x-24,548,48,37);
    });
  }
  function drawXTouch() {
    svgEl('rect',{x:3,y:3,width:1034,height:694,rx:24,class:'shell'},hardware);
    for(let row=0;row<3;row++)for(let col=0;col<60;col++)svgEl('circle',{cx:40+col*16,cy:14+row*10,r:2.4,fill:'#111317'},hardware);
    for(let i=0;i<8;i++) {
      const x=80+i*72;
      svgEl('rect',{x:x-33,y:52,width:66,height:607,rx:8,class:'panel'},hardware);
      knob('k'+(i+1),x,89,String(i+1));
      svgEl('rect',{x:x-26,y:132,width:52,height:39,rx:3,class:'scribble'},hardware);text(x,156,'STRIP '+(i+1),hardware,'minor');
      for(let j=0;j<12;j++)svgEl('rect',{x:x-25,y:192+j*9,width:4,height:5,rx:1,fill:'#454d51'},hardware);
      ['rec','solo','mute','select'].forEach((name,r)=>key(name+(i+1),name==='select'?'Select':name[0].toUpperCase()+name.slice(1),x-12,191+r*33,40,25));
      fader('f'+(i+1),x,370,260,String(i+1));
    }
    text(340,352,'X-TOUCH',hardware,'device-name');
    fader('master',658,370,260,'MAIN');
    text(750,60,'ENCODER ASSIGN',hardware,'minor');
    [['track','Track'],['pan','Pan'],['eq','EQ'],['send','Send'],['plugin','Plug-In'],['instrument','Inst']].forEach(([id,l],i)=>key(id,l,636+i*41,76,35,25));
    text(936,87,'X-TOUCH',hardware,'device-name');
    key('name','Name/|Value',636,138,43,34);
    svgEl('rect',{x:696,y:138,width:298,height:34,rx:4,class:'scribble'},hardware);text(845,160,'BARS    BEATS    TICKS',hardware,'minor');
    key('global','Global|View',636,194,43,32);
    [['midi','MIDI|Tracks'],['inputs','Inputs'],['audio','Audio|Tracks'],['audioinst','Audio|Inst'],['aux','Aux'],['busses','Busses'],['outputs','Outputs'],['user','User']].forEach(([id,l],i)=>key(id,l,695+i*38,194,34,32));
    text(845,247,'FUNCTION',hardware,'minor');
    for(let i=0;i<8;i++)key('fn'+i,'F'+(i+1),695+i*38,257,34,24);
    key('flip','Flip',636,296,43,30);
    text(730,302,'MODIFY',hardware,'minor');text(842,302,'AUTOMATION',hardware,'minor');text(958,302,'UTILITY',hardware,'minor');
    [['shift','Shift'],['option','Option'],['control','Control'],['alt','Alt']].forEach(([id,l],i)=>key(id,l,695+(i%2)*43,313+Math.floor(i/2)*38,39,27));
    [['read','Read/|Off'],['write','Write'],['trim','Trim'],['touch','Touch'],['latch','Latch'],['group','Group']].forEach(([id,l],i)=>key(id,l,788+(i%3)*43,313+Math.floor(i/3)*38,39,27));
    [['save','Save'],['undo','Undo'],['cancel','Cancel'],['enter','Enter']].forEach(([id,l],i)=>key(id,l,922+(i%2)*43,313+Math.floor(i/2)*38,39,27));
    text(849,399,'TRANSPORT',hardware,'minor');
    [['marker','Marker'],['nudge','Nudge'],['cycle','Cycle'],['drop','Drop'],['replace','Replace'],['click','Click'],['solo','Solo']].forEach(([id,l],i)=>key(id,l,695+i*45,411,40,25));
    [['rew','Rewind'],['ff','Fast|Fwd'],['stop','Stop'],['play','Play'],['record','Record']].forEach(([id,l],i)=>key(id,l,695+i*63,450,56,32));
    text(747,504,'FADER BANK',hardware,'minor');key('bankL','<',700,513,36);key('bankR','>',754,513,36);
    text(747,559,'CHANNEL',hardware,'minor');key('channelL','<',700,568,36);key('channelR','>',754,568,36);
    key('up','Up',731,607,33,23);key('left','<',695,636,32,23);key('zoom','Zoom',731,636,33,23);key('right','>',768,636,32,23);key('down','Dn',731,666,33,23);
    knob('jog',905,598,'JOG',63);key('scrub','Scrub',962,514,43,27);
  }
  // Geometry follows the accepted Mini guide drawing (manufacturer quick start, pages 18-19).
  function drawMini() {
    svgEl('rect',{x:12,y:12,width:1076,height:342,rx:28,class:'mini-case'},hardware);
    svgEl('rect',{x:30,y:60,width:850,height:275,rx:14,class:'mini-inset'},hardware);
    svgEl('text',{x:40,y:43,class:'mini-brand'},hardware).textContent='X-TOUCH MINI';
    const bottom=['Undo','Redo','Rewind','Forward','Loop','Stop','Play','Record'];
    n8.forEach((n,i)=>{const x=84+i*103;miniKnob('k'+n,x,108,'Track '+n);miniKey('top'+n,'Track '+n,x,203,n);miniKey('bottom'+n,bottom[i],x,281,n);});
    svgEl('rect',{x:895,y:60,width:78,height:275,rx:10,class:'mini-inset'},hardware);
    fader('master',934,85,225);text(934,48,'Master',hardware,'mini-note');
    svgEl('circle',{cx:1028,cy:126,r:4,class:'mini-light'},hardware);text(1028,150,'MC mode',hardware,'mini-note');
    miniKey('layerA','A',1028,203,0,60,43);text(1028,264,'LAYER',hardware,'mini-note');miniKey('layerB','B',1028,281,0,60,43);
  }
  // Launchpad drawings follow the accepted Launchpad guide hardware (Pro Mk3 and X top views).
  const LP={cls:'control-label lp-label',ty:3,ty2:-2,lh:9};
  function drawLaunchpadPro() {
    svgEl('rect',{x:8,y:8,width:560,height:570,rx:15,class:'shell'},hardware);
    [['shift','Shift'],['left','Left'],['right','Right'],['session','Session'],['note','Note'],['chord','Chord'],['custom','Custom'],['sequencer','Sequencer'],['projects','Projects']].forEach(([id,l],i)=>key(id,l,i?86+(i-1)*52:30,30,44,44,LP));
    text(524,55,'LP PRO',hardware,'lp-brand');
    [['up','Up'],['down','Down'],['clear','Clear'],['duplicate','Duplicate'],['quantise','Quantise'],['fixedlength','Fixed|Length'],['play','Play'],['record','Record']].forEach(([id,l],i)=>key(id,l,30,86+i*52,44,44,LP));
    for(let r=0;r<8;r++){for(let c=0;c<8;c++)key('p'+r+c,'',86+c*52,86+r*52,44,44,{led:true,base:'nodim'});key('s'+r,'>',502,86+r*52,44,44,Object.assign({led:true,base:'nodim',scene:true},LP));}
    for(let c=0;c<8;c++){svgEl('rect',{x:86+c*52,y:510,width:44,height:18,rx:3,class:'control-face'},hardware);svgEl('path',{d:`M${98+c*52} 519h20`,class:'track-mark'},hardware);}
    [['recarm','Record|Arm'],['mute','Mute'],['solo','Solo'],['volume','Volume'],['pan','Pan'],['sends','Sends'],['device','Device'],['stopclip','Stop|Clip']].forEach(([id,l],c)=>key(id,l,86+c*52,538,44,24,LP));
    key('setup','Setup',35,537,32,25,LP);
  }
  function drawLaunchpadX() {
    svgEl('rect',{x:8,y:8,width:510,height:510,rx:15,class:'shell'},hardware);
    const round=Object.assign({round:true},LP);
    [['up','Up'],['down','Down'],['left','Left'],['right','Right'],['session','Session'],['note','Note'],['custom','Custom'],['capture','Capture|MIDI']].forEach(([id,l],i)=>key(id,l,52+i*52,52,20,20,round));
    text(468,55,'LP X',hardware,'lp-brand');
    for(let r=0;r<8;r++){for(let c=0;c<8;c++)key('p'+r+c,'',30+c*52,86+r*52,44,44,{led:true,base:'nodim'});key('s'+r,'>',468,108+r*52,19,19,Object.assign({round:true,led:true,base:'nodim',scene:true},LP));}
  }

  /* Device state beyond labels and lights: Mini knob rings and Launchpad pad LEDs. */
  let rings='vol';
  const miniState={reset(){rings='vol';control('top1').lit=true;},apply(e){if(e.rings)rings=e.rings;n8.forEach((n,i)=>control('k'+n).dots.forEach((d,j)=>d.classList.toggle('on',rings==='pan'?j===5:rings!=='off'&&j===(i*2+3)%11)));}};
  const TRACK=['#0000ff','#00ffad','#ff00ad','#ff8500','#ff00ad','#ff8500','#9dff00','#00ff46'], DARK='#20252b';
  const pads=new Map(), scenes=new Map();
  function led(c,on,mode,off) { c.face.setAttribute('fill',on);c.face.style.setProperty('--led-on',on);c.face.style.setProperty('--led-off',off||DARK);c.face.setAttribute('class','led-face'+(mode?' vg-'+mode:'')); }
  function parseCodes(spec,map) { spec.trim().split(/\s+/).forEach(t=>{const [k,v='']=t.split(':');if(k==='all')map.clear();else if(v)map.set(k,v);else map.delete(k);}); }
  const launchpadState={
    reset(){pads.clear();scenes.clear();for(let c=0;c<8;c++)pads.set('0,'+c,'r');},
    apply(e){
      if(e.pads)parseCodes(e.pads,pads); if(e.scenes)parseCodes(e.scenes,scenes);
      for(let r=0;r<8;r++){
        let content=false,playing=false;
        for(let c=0;c<8;c++){
          const v=pads.get(r+','+c)||'', p=control('p'+r+c), t=TRACK[c]; if(v)content=true; if(v==='p')playing=true;
          if(v==='r')led(p,t);else if(v==='p')led(p,'#ffffff','pulse');else if(v==='q')led(p,'#ffffff','flash',t);else if(v==='rec')led(p,'#ff0000','pulse');
          else if(v==='qrec')led(p,'#ff0000','flash');else if(v==='qs')led(p,'#ffffff','flash');else if(v==='src')led(p,'#ffff00','flash');else if(v==='ack')led(p,'#ffffff','ack');else led(p,DARK);
        }
        const s=control('s'+r), o=scenes.get(String(r));
        if(o==='src')led(s,'#ffff00','flash');else if(o==='ql')led(s,'#00ff00','flash');else if(o==='qs')led(s,'#ff8500','flash');else if(o==='ack')led(s,'#ffffff','ack');else led(s,playing?'#00ff00':content?'#0000ff':DARK);
      }
    }
  };
  const NOTE='Highlights and motion are instructions, not live LEDs. Select is blue, Mute green, Solo yellow and Record red. Held modifiers are pink.';
  const DEVICES={
    xtouch:{name:'X-Touch',W:1040,H:700,draw:drawXTouch,flows:()=>xt,note:NOTE},
    xl3:{name:'Launch Control XL3',W:628,H:602,draw:drawXL3,flows:()=>xl,note:NOTE},
    mini:Object.assign({name:'X-Touch Mini',W:1100,H:370,draw:drawMini,flows:()=>mini,wide:true,note:'Highlights and motion are instructions. Amber shows example hardware lights; the Mini\'s buttons light in one colour. Held Layer buttons are pink.'},miniState),
    launchpad:Object.assign({variants:{pro:{name:'Launchpad Pro Mk3',short:'Pro Mk3',W:580,H:590,draw:drawLaunchpadPro},x:{name:'Launchpad X',short:'X',W:530,H:530,draw:drawLaunchpadX}},flows:lpFlows,camera:'whole',badge:10,
      note:'Pad colours show example LEDs, not a live MPC connection. Empty pads are dark, ready clips use track colours, playing clips pulse white, recording pulses red, queued actions flash, and a short white flash means MPC accepted an edit. The top row is Arrangement.'},launchpadState)
  };
  const variant=()=>{const x=document.getElementById('choose-x');return x&&x.checked?'x':'pro';};

  root.innerHTML='<h2>Find the controls</h2><p>Pick a task. The drawing plays each gesture in order. Nothing here controls your hardware.</p>'+
    '<div class="vg-picker"><div class="vg-tasks" role="group" aria-label="Tasks"></div><div class="vg-variant" role="group" aria-label="Controller model" hidden></div></div>'+
    '<div class="vg-steps" role="group" aria-label="Steps"></div>'+
    '<div class="vg-panel" id="vg-stage">'+
      '<div class="vg-top" aria-live="polite" aria-atomic="true"><p class="vg-workflow-title"></p><h3></h3><p class="vg-instruction"></p><ol class="vg-actions" aria-label="Gesture, in order"></ol></div>'+
      '<div class="vg-drawing"><div class="vg-stage-tools"><button type="button" class="vg-play"></button><button type="button" class="vg-whole" aria-pressed="false">Whole controller</button></div><div class="vg-scroll"></div><p class="vg-swipe">Swipe the drawing to see the rest of the controller.</p></div>'+
      '<div class="vg-bottom"><div class="vg-result"><b>Result</b><p></p></div>'+
        '<div class="vg-nav"><button type="button" class="vg-prev">Back</button><button type="button" class="vg-next"></button></div>'+
        '<a class="vg-reference">Full reference below</a></div>'+
    '</div>'+
    '<div class="vg-legend"><span><i></i>Press</span><span><i class="turn"></i>Turn / move</span><span><i class="hold"></i>Hold while using the next control</span><span><b class="vg-num">1</b>Order</span></div>'+
    '<p class="vg-note"></p>';
  const scroller=root.querySelector('.vg-scroll');
  const svg=svgEl('svg',{role:'img','aria-labelledby':'vg-diagram-title',class:'vg-hardware spot'},scroller);
  const title=svgEl('title',{id:'vg-diagram-title'},svg);
  const hardware=svgEl('g',{},svg);
  // Order badges and HOLD tags sit above the hardware; press ripples above those.
  const marks=svgEl('g',{class:'vg-marks'},svg), ripples=svgEl('g',{class:'vg-fx'},svg);
  const panel=root.querySelector('.vg-panel'), tasksEl=root.querySelector('.vg-tasks');
  let dev, W, H, WHOLE, flows=[], selected=0;
  function build() {
    const base=DEVICES[device], v=base.variants?base.variants[variant()]:{};
    dev=Object.assign({},base,v); W=dev.W; H=dev.H; WHOLE=[0,0,W,H];
    stop(); controls.clear(); hardware.replaceChildren(); marks.replaceChildren(); ripples.replaceChildren();
    svg.setAttribute('data-device',device+(base.variants?'-'+variant():''));
    panel.classList.toggle('vg-wide',!!dev.wide);
    root.querySelector('.vg-note').textContent=dev.note;
    dev.draw();
    // One button per task; a model switch keeps the same task when the other model has it.
    const previous=flows[selected]&&flows[selected].title;
    flows=dev.flows(variant()); tasksEl.replaceChildren();
    flows.forEach((f,i)=>{const b=el('button',{type:'button','aria-pressed':'false','aria-controls':'vg-stage'},tasksEl);b.textContent=f.title;b.addEventListener('click',()=>chooseFlow(i));});
    selected=Math.max(0,flows.findIndex(f=>f.title===previous));
    variantBox.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.variant===variant())));
    cam=WHOLE.slice(); applyCamera();
  }
  // The model switch mirrors the page's own radio buttons, which also filter the detailed walkthroughs.
  const variantBox=root.querySelector('.vg-variant');
  if(DEVICES[device]&&DEVICES[device].variants) {
    variantBox.hidden=false;
    Object.entries(DEVICES[device].variants).forEach(([k,v])=>{const b=el('button',{type:'button','data-variant':k},variantBox);b.textContent=v.short;b.addEventListener('click',()=>{const input=document.getElementById('choose-'+k);if(input&&!input.checked){input.checked=true;input.dispatchEvent(new Event('change',{bubbles:true}));}});});
  }

  /* Camera: frame the controls a step uses, at a fixed aspect so the page never jumps. */
  let cam=[0,0,1,1], camFrame=0, whole=false;
  function applyCamera() { svg.setAttribute('viewBox',cam.map(v=>Math.round(v*100)/100).join(' ')); }
  function frameFor(step) {
    if(whole||printing||dev.camera==='whole'||scroller.scrollWidth>scroller.clientWidth+1) return WHOLE.slice();
    let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
    step.actions.forEach(a=>a.ids.forEach(id=>{const b=control(id).box;x0=Math.min(x0,b[0]-12);y0=Math.min(y0,b[1]-18);x1=Math.max(x1,b[0]+b[2]);y1=Math.max(y1,b[1]+b[3]);}));
    const A=W/H, rect=svg.getBoundingClientRect(), shown=rect.width?Math.min(rect.width,rect.height*A):W;
    const pad=22, minW=Math.min(W,Math.max(W*.3,shown/1.7));
    const w=Math.max(x1-x0+2*pad,(y1-y0+2*pad)*A,minW);
    if(w>=W*.85) return WHOLE.slice();
    const h=w/A;
    return [Math.max(0,Math.min(W-w,(x0+x1)/2-w/2)),Math.max(0,Math.min(H-h,(y0+y1)/2-h/2)),w,h];
  }
  function setCamera(target,animate) {
    cancelAnimationFrame(camFrame);
    if(!animate||reduce.matches) { cam=target; applyCamera(); return; }
    const from=cam.slice(), start=performance.now(), duration=750;
    const tick=now=>{const k=Math.min(1,(now-start)/duration),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;cam=from.map((v,i)=>v+(target[i]-v)*e);applyCamera();if(k<1)camFrame=requestAnimationFrame(tick);};
    camFrame=requestAnimationFrame(tick);
  }

  /* State: labels and lights, with held-menu overlays, plus device state. */
  function paintControls() {
    controls.forEach(c=>{
      const v=c.over!==undefined?c.over:c.cur; if(c.setLabel&&v!==c.shown){c.shown=v;c.setLabel(v);}
      c.g.classList.toggle('lit',!!(c.olit!==undefined?c.olit:c.lit));
    });
  }
  function apply(e) {
    if(!e) return;
    const each=(map,fn)=>map&&Object.entries(map).forEach(([id,v])=>{const c=controls.get(id);if(c)fn(c,v);});
    each(e.labels,(c,v)=>{c.cur=v;}); each(e.olabels,(c,v)=>{c.over=v;});
    each(e.lit,(c,v)=>{c.lit=v;}); each(e.olit,(c,v)=>{c.olit=v;});
    if(dev.apply) dev.apply(e);
    paintControls();
  }
  function releaseOverlays() { controls.forEach(c=>{delete c.over;delete c.olit;}); paintControls(); }
  function renderState(final) {
    const s=current();
    controls.forEach(c=>{c.cur=c.def;delete c.over;c.lit=false;delete c.olit;});
    if(dev.reset) dev.reset();
    apply(s.start||{});
    if(final) { s.actions.forEach(a=>apply(a.effect)); apply(s.end); }
  }

  /* Gesture player: one timeline per step, looped while visible and not paused. */
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let stepIndex=0, loop=0, token=0, timers=[], running=[], holds=[];
  let paused=reduce.matches, visible=true, printing=false;
  const chipsEl=root.querySelector('.vg-actions'), resultEl=root.querySelector('.vg-result');
  const playButton=root.querySelector('.vg-play'), prevButton=root.querySelector('.vg-prev'), nextButton=root.querySelector('.vg-next'), wholeButton=root.querySelector('.vg-whole');
  const current=()=>flows[selected].steps[stepIndex];
  const canPlay=()=>!paused&&visible&&!printing&&!document.hidden;
  function after(ms,fn) { const t=token; timers.push(setTimeout(()=>{if(t===token)fn();},ms)); }
  function animate(node,frames,options) { if(!node.animate) return null; const a=node.animate(frames,options); running.push(a); return a; }
  function setChip(i) { chipsEl.querySelectorAll('li').forEach((li,j)=>li.classList.toggle('now',i===j)); }
  function stop() {
    token++; timers.forEach(clearTimeout); timers=[];
    running.forEach(a=>{try{a.cancel();}catch(e){}}); running=[]; holds=[];
    controls.forEach(c=>c.g.classList.remove('active','held-on'));
    ripples.replaceChildren(); setChip(-1); resultEl.classList.remove('lit');
  }
  function ripple(c,colour) {
    const [x,y,w,h]=c.box, r=svgEl('circle',{cx:x+w/2,cy:y+h/2,r:Math.max(w,h)/2,class:'vg-ripple',stroke:colour},ripples);
    const a=animate(r,[{transform:'scale(.6)',opacity:.95},{transform:'scale(1.7)',opacity:0}],{duration:650,easing:'ease-out'});
    if(a) a.onfinish=()=>r.remove(); else r.remove();
  }
  function flash(c,ms) { c.g.classList.add('active'); after(ms,()=>c.g.classList.remove('active')); }
  function pressOne(c,colour) { flash(c,650); animate(c.body,[{transform:'scale(1)'},{transform:'scale(.84)',offset:.35},{transform:'scale(1)'}],{duration:520,easing:'ease-out'}); ripple(c,colour); }
  function holdDown(c) { c.g.classList.add('active','held-on'); const a=animate(c.body,[{transform:'scale(1)'},{transform:'scale(.86)'}],{duration:240,fill:'forwards',easing:'ease-out'}); if(a)holds.push(a); }
  function turnOne(c) { flash(c,1400); animate(c.body,[{transform:'rotate(0deg)'},{transform:'rotate(-55deg)',offset:.3},{transform:'rotate(55deg)',offset:.75},{transform:'rotate(0deg)'}],{duration:1400,easing:'ease-in-out'}); }
  function moveOne(c) { const t=c.travel||120; flash(c,1500); animate(c.body,[{transform:'translateY(0px)'},{transform:'translateY('+(-.28*t)+'px)',offset:.4},{transform:'translateY('+(.18*t)+'px)',offset:.8},{transform:'translateY(0px)'}],{duration:1500,easing:'ease-in-out'}); }
  function schedule(first) {
    if(!canPlay()) return;
    const s=current(); let t=first?850:450;
    s.actions.forEach((a,i)=>{
      after(t,()=>setChip(i));
      if(a.verb==='hold') { after(t,()=>{a.ids.forEach(id=>holdDown(control(id)));apply(a.effect);}); t+=700; }
      else if(a.verb==='press') { const id=a.ids[loop%a.ids.length]; after(t,()=>{pressOne(control(id),palette[a.color][0]);apply(a.effect);}); t+=820; }
      else { after(t,()=>apply(a.effect)); a.ids.forEach((id,j)=>after(t+j*80,()=>(a.verb==='turn'?turnOne:moveOne)(control(id)))); t+=1500+(a.ids.length-1)*80; }
    });
    after(t,()=>{setChip(-1);resultEl.classList.add('lit');apply(s.end);});
    t+=1700;
    after(t,()=>{resultEl.classList.remove('lit');holds.forEach(a=>a.reverse());controls.forEach(c=>c.g.classList.remove('active','held-on'));releaseOverlays();apply(s.release);});
    after(t+900,()=>{stop();loop++;renderState(false);schedule(false);});
  }
  function restart() { stop(); const live=canPlay(); svg.classList.toggle('vg-live',live); renderState(!live); schedule(true); }
  // A small media icon on the drawing; the accessible name carries the words.
  function updatePlayButton() {
    const label=paused?'Play animation':'Pause animation';
    playButton.setAttribute('aria-label',label);playButton.title=label;
    playButton.innerHTML=paused?'<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5v9l7.5-4.5z"/></svg>':'<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z"/></svg>';
  }

  function badge(i,c,colour) {
    const g=svgEl('g',{class:'vg-badge'},marks), r=dev.badge||9;
    svgEl('circle',{cx:c.box[0]+2,cy:c.box[1]+2,r,fill:colour},g);
    svgEl('text',{x:c.box[0]+2,y:c.box[1]+6},g).textContent=String(i+1);
  }
  function holdTag(c) {
    const g=svgEl('g',{class:'vg-holdtag'},marks), cx=c.box[0]+c.box[2]/2, y=c.box[1]-16;
    svgEl('rect',{x:cx-19,y,width:38,height:14,rx:7},g);
    svgEl('text',{x:cx,y:y+10.5},g).textContent='HOLD';
  }
  const verbOf=a=>a.say||a.verb[0].toUpperCase()+a.verb.slice(1);
  function showStep(index) {
    stepIndex=index; loop=0;
    const f=flows[selected], s=f.steps[index], last=f.steps.length-1, affected=new Set();
    [s.start,s.end,...s.actions.map(a=>a.effect)].forEach(e=>{if(!e)return;['labels','olabels','lit','olit'].forEach(k=>e[k]&&Object.keys(e[k]).forEach(id=>affected.add(id)));if(e.rings)n8.forEach(n=>affected.add('k'+n));});
    controls.forEach((c,id)=>{c.g.setAttribute('class',(c.base+(affected.has(id)?' affected':'')).trim());c.g.removeAttribute('style');});
    s.actions.forEach(a=>a.ids.forEach(id=>{const g=control(id).g;g.classList.add('highlight',a.verb);g.style.setProperty('--action-color',palette[a.color][0]);g.style.setProperty('--action-bg',palette[a.color][1]);}));
    marks.replaceChildren();
    s.actions.forEach(a=>{if(a.verb==='hold')a.ids.forEach(id=>holdTag(control(id)));});
    s.actions.forEach((a,i)=>badge(i,control(a.ids[0]),palette[a.color][0]));
    root.querySelectorAll('.vg-steps button').forEach((b,i)=>{if(i===index)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
    root.querySelector('.vg-workflow-title').textContent=f.title+' · step '+(index+1)+' of '+f.steps.length;
    root.querySelector('.vg-top h3').textContent=s.title;
    root.querySelector('.vg-instruction').textContent=s.instruction;
    resultEl.querySelector('p').textContent=s.result;
    const reference=root.querySelector('.vg-reference'); reference.hidden=!f.reference; if(f.reference)reference.href=f.reference;
    chipsEl.replaceChildren();
    s.actions.forEach((a,i)=>{const li=el('li',{},chipsEl);li.style.setProperty('--action-color',palette[a.color][0]);const n=el('span',{class:'vg-num'},li);n.textContent=String(i+1);li.append(document.createTextNode(verbOf(a)+' '+a.label));});
    // aria-disabled keeps keyboard focus on the button when it reaches an end.
    prevButton.setAttribute('aria-disabled',String(index===0));
    nextButton.textContent=index<last?'Next step':'Next task';
    nextButton.setAttribute('aria-disabled',String(index===last&&selected===flows.length-1));
    title.textContent=dev.name+' - '+f.title+' - '+s.title+'. '+s.actions.map((a,i)=>(i+1)+' '+verbOf(a).toLowerCase()+' '+a.label).join('; ');
    updateWholeButton();
    setCamera(frameFor(s),true);
    centreScroller(s);
    restart();
  }
  // On narrow screens a wide controller scrolls sideways; start each step centred on its controls.
  function updateWholeButton() { wholeButton.hidden=dev.camera==='whole'||scroller.scrollWidth>scroller.clientWidth+1; }
  function centreScroller(s) {
    if(scroller.scrollWidth<=scroller.clientWidth) return;
    let x0=Infinity,x1=-Infinity; s.actions.forEach(a=>a.ids.forEach(id=>{const b=control(id).box;x0=Math.min(x0,b[0]);x1=Math.max(x1,b[0]+b[2]);}));
    const scale=scroller.scrollWidth/W; scroller.scrollTo({left:Math.max(0,((x0+x1)/2)*scale-scroller.clientWidth/2),behavior:reduce.matches?'auto':'smooth'});
  }
  function chooseFlow(i) {
    selected=i;
    tasksEl.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
    const chosen=tasksEl.children[i]; if(chosen&&tasksEl.scrollWidth>tasksEl.clientWidth)tasksEl.scrollLeft=chosen.offsetLeft-(tasksEl.clientWidth-chosen.offsetWidth)/2;
    const steps=root.querySelector('.vg-steps');steps.replaceChildren();
    flows[selected].steps.forEach((s,i)=>{const b=el('button',{type:'button','aria-controls':'vg-stage'},steps);const n=el('span',{},b);n.textContent=String(i+1).padStart(2,'0');b.append(document.createTextNode(s.title));b.addEventListener('click',()=>showStep(i));});
    setCamera(WHOLE.slice(),false);showStep(0);
  }
  prevButton.addEventListener('click',()=>{if(stepIndex>0)showStep(stepIndex-1);});
  nextButton.addEventListener('click',()=>{if(stepIndex<flows[selected].steps.length-1)showStep(stepIndex+1);else if(selected<flows.length-1)chooseFlow(selected+1);});
  playButton.addEventListener('click',()=>{paused=!paused;updatePlayButton();restart();});
  wholeButton.addEventListener('click',()=>{whole=!whole;wholeButton.setAttribute('aria-pressed',String(whole));wholeButton.textContent=whole?'Zoom to controls':'Whole controller';setCamera(frameFor(current()),true);});
  reduce.addEventListener('change',()=>{paused=reduce.matches;updatePlayButton();restart();});
  document.querySelectorAll('input[name="surface"]').forEach(input=>input.addEventListener('change',()=>{if(DEVICES[device].variants){build();chooseFlow(selected);}}));
  window.addEventListener('beforeprint',()=>{printing=true;restart();setCamera(WHOLE.slice(),false);});
  window.addEventListener('afterprint',()=>{printing=false;setCamera(frameFor(current()),false);restart();});
  document.addEventListener('visibilitychange',restart);
  if('IntersectionObserver' in window) new IntersectionObserver(entries=>{const v=entries[entries.length-1].isIntersecting;if(v!==visible){visible=v;restart();}},{threshold:.2}).observe(panel);
  if('ResizeObserver' in window) { let lastWidth=0; new ResizeObserver(()=>{const w=Math.round(svg.getBoundingClientRect().width);if(w&&w!==lastWidth){lastWidth=w;updateWholeButton();setCamera(frameFor(current()),false);}}).observe(svg); }
  if(!DEVICES[device]) return;
  build(); root.hidden=false; updatePlayButton(); chooseFlow(selected);
})();
