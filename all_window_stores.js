// --- STORE: network ---
const network_client = {
  urlBuilder: undefined,
  create: create(i,a={},c){return _(this,void 0,void 0,function*(){return yield this.createMatchMakeRequest("create",i,a,c)})},
  joinById: joinById(i,a={},c){return _(this,void 0,void 0,function*(){return yield this.createMatchMakeRequest("joinById",i,a,c)})},
};

const network_clientConnectionString = "wss://2chkezur.gimkitconnect.com";

const network_authId = "6a73689555963c199bea4d96";

const network_findingServerForGame = false;

const network_errorFindingServerForGame = false;

const network_attemptingToConnect = false;

const network_attemptingToReconnect = false;

const network_failedToReconnect = false;

const network_hasJoinedRoom = true;

const network_joinedRoom = true;

const network_errorJoiningRoom = false;

const network_error = null;

const network_isOffline = false;

const network_isUpToDateWithPingPong = true;

const network_syncingAfterReconnection = false;

const network_phaseBeforeReconnect = null;

const network_roomIntentErrorMessage = "";

const network_ping = 0;

const network_room = {
  onStateChange: function d(y){return s.register(y,this===null)},
  onError: function d(y){return s.register(y,this===null)},
  onLeave: function d(y){return s.register(y,this===null)},
  onJoin: function d(y){return s.register(y,this===null)},
  hasJoined: true,
  roomId: "7tNXnByzi",
  name: "MapRoom",
  sessionId: "iiZXI1WWD",
  serializerId: "schema",
  reconnectionToken: "7tNXnByzi:kuOy96c2l",
  send: send(c,u){let p=[v.Protocol.ROOM_DATA];typeof c=="string"?f.encode.string(p,c):f.encode.number(p,c);let l;if(u!==void 0){let m=d.encode(u);l=new Uint8Array(p.length+m.byteLength),l.set(new Uint8Array(p),0),l.set(new Uint8Array(m),p.length)}else l=new Uint8Array(p);this.connection.send(l.buffer)},
  dispatchMessage: dispatchMessage(c,u){var p;let l=this.getMessageHandlerKey(c);this.onMessageHandlers.events[l]?this.onMessageHandlers.emit(l,u):this.onMessageHandlers.events["*"]?this.onMessageHandlers.emit("*",c,u):(p=console.warn)===null||p===void 0||p.call(console,`colyseus.js: onMessage() not registered for type '${c}'.`)},
};


// --- STORE: scene ---
const scene_gpuTier = 3;

const scene_currentScene = "game";

const scene_isCursorOverCanvas = false;


// --- STORE: loading ---
const loading_percentageAssetsLoaded = 100;

const loading_completedInitialLoad = true;

const loading_loadedInitialTerrain = true;

const loading_loadedInitialDevices = true;


// --- STORE: phaser ---
const phaser_mainCharacterTeleported = false;

const phaser_mainCharacter = {
  isMain: true,
  isActive: false,
  isDestroyed: false,
  update: r=>{if(this.movement.update(r),!this.culling.isInCamera)return;this.animation.update(r),this.depth.update(),this.flip.update(),this.scale.update(),this.tint.update(),this.alpha.update(),this.aimingAndLookingAround.update(),this.characterTrail.update();let B=wz({teamId:this.teamId});this.healthbar.update({delta:r}),this.indicator.update({teamState:B,delta:r}),this.position.update(r),this.nametag.update({teamState:B}),this.shadow.update(),this.physics.updateDebugGraphics(),this.depth.currentDepth!==this.spine.depth&&this.spine.setDepth(this.depth.currentDepth),this.isMain&&(me()?Xz({prevX:this.prevBody.x,prevY:this.prevBody.y,x:this.body.x,y:this.body.y}):Vz({prevX:this.prevBody.x,prevY:this.prevBody.y,x:this.body.x,y:this.body.y})),this.prevBody={x:this.body.x,y:this.body.y}},
  setIsMain: r=>{this.isMain=r,r&&(this.physics.setupBody(this.movement.targetX,this.movement.targetY),k.phaser.mainCharacter=this)},
  destroy: ()=>{this.isDestroyed=!0,this.spine.destroy(!0),this.nametag.destroy(),this.indicator.destroy(),this.healthbar.destroy(),this.aimingAndLookingAround.destroy(),this.characterTrail.destroy(),this.animation.destroy(),this.shadow.destroy(),this.physics.destroy(),this.impactAnimation.destroy()},
  id: "6a73689555963c199bea4d96",
  type: "player",
  teamId: "__NO_TEAM_ID",
};


// --- STORE: memorySystem ---
const memorySystem_counters = {
  collidingTiles: 1953,
  nonCollidingTiles: 2,
  wires: 0,
  codeGrids: 14,
};

const memorySystem_limits = {
  deviceMaxOnMapDefault: 5000,
  collidingTiles: 2500,
  nonCollidingTiles: 999999,
  wires: 999999999999,
  codeGrids: 999999999999,
  blocksPerCodeGrid: 75,
  codeGridsPerDevice: 6,
  customAssetOnMapDefault: 0,
};

const memorySystem_costs = {
  deviceInitialDefault: 10,
  deviceSubsequentDefault: 10,
  nonCollidingTile: 2,
  collidingTile: 3,
  wire: 10,
  codeGrid: 500,
  customAssetDefault: 999999999999,
};

const memorySystem_usedMemoryCost = 20103;

const memorySystem_maxUsedMemory = 100000;


// --- STORE: me ---
const me_roleLevel = 50;

const me_myTeam = "__NO_TEAM_ID";

const me_spawnPosition = {
  x: 738,
  y: 63731,
};

const me_teleportCount = 1;

const me_classDesigner = {
  lastActivatedClassDeviceId: "",
  lastClassDeviceActivationId: 0,
  activeClassDeviceId: "",
};

const me_adding = {
  mode: "none",
};

const me_removing = {
  removingMode: "Everything",
  removingTilesMode: "Top Layer",
  removingTilesLayer: 3,
  removingTilesEraserSize: 1,
};

const me_inventory = {
  isCurrentWaitingSoundForItem: false,
  currentWaitingEndTime: 0,
  maxSlots: 999,
  alertFeed: undefined,
  activeInteractiveSlot: 0,
  infiniteAmmo: true,
};

const me_context = {
  cursorIsOverCharacterId: "",
};

const me_interactives = {
  deviceId: "",
};

const me_deviceUI = {
  desiredOpenDeviceId: undefined,
  serverVersionOpenDeviceId: "",
};

const me_nonDismissMessage = {
  title: "",
  description: "",
};

const me_spectating = {
  id: "",
  name: "",
  shuffle: false,
};

const me_xp = {
  showingLevelUp: false,
};

const me_preferences = {
  startGameWithMode: "liveGame",
};

const me_cinematicMode = {
  enabled: false,
  mainCharacterVisible: true,
  charactersVisible: true,
  nameTagsVisible: true,
  followingMainCharacter: true,
  hidingGUI: false,
};

const me_health = {
  lives: -1,
  health: 50,
  shield: 50,
  fragility: 0,
  maxHealth: 50,
  maxShield: 50,
};

const me_zoneDropOverrides = {
  allowWeaponDrop: true,
  allowItemDrop: true,
  allowResourceDrop: true,
};

const me_mood = {
  activeDeviceId: "",
  vignetteActive: true,
  vignetteStrength: 0,
};

const me_mobileControls = {
  left: false,
  right: false,
  up: false,
};

const me_customAssets = {
  currentId: undefined,
  currentOptionId: undefined,
  currentIcon: undefined,
  currentName: undefined,
  currentData: undefined,
  showDeleteConfirm: false,
  isUIOpen: false,
};

const me_gotKicked = false;

const me_currentAction = "none";

const me_phase = false;

const me_movementSpeed = 310;

const me_completedInitialPlacement = true;

const me_isRespawning = false;

const me_unredeemedXP = 0;

const me_properties = {
  enhancer_: function Yc(e,t,n){return kE(e)?e:Array.isArray(e)?Pr.array(e,{name:n}):Mu(e)?Pr.object(e,void 0,{name:n}):bh(e)?Pr.map(e,{name:n}):Sl(e)?Pr.set(e,{name:n}):typeof e=="function"&&!Ip(e)&&!$p(e)?uN(e)?sh(e):Pp(n,e):e},
  name_: "ObservableMap",
  interceptors_: undefined,
  changeListeners_: undefined,
  dehancer: undefined,
  has_: function(r){return this.data_.has(r)},
  has: function(r){var i=this;if(!Ke.trackingDerivation)return this.has_(r);var a=this.hasMap_.get(r);if(!a){var l=a=new Iu(this.has_(r),Ny,"ObservableMap.key?",!1);this.hasMap_.set(r,l),kN(l,function(){return i.hasMap_.delete(r)})}return a.get()},
  set: function(r,i){var a=this.has_(r);if(Sa(this)){var l=wa(this,{type:a?Hs:Ou,object:this,newValue:i,name:r});if(!l)return this;i=l.newValue}return a?this.updateValue_(r,i):this.addValue_(r,i),this},
  delete: function(r){var i=this;if(this.keysAtom_,Sa(this)){var a=wa(this,{type:V0,object:this,name:r});if(!a)return!1}if(this.has_(r)){var l=dp(),c=Za(this),h=c||l?{observableKind:"map",debugObjectName:this.name_,type:V0,object:this,oldValue:this.data_.get(r).value_,name:r}:null;return wl(function(){var p;i.keysAtom_.reportChanged(),(p=i.hasMap_.get(r))==null||p.setNewValue_(!1);var v=i.data_.get(r);v.setNewValue_(void 0),i.data_.delete(r)}),c&&es(this,h),!0}return!1},
  updateValue_: function(r,i){var a=this.data_.get(r);if(i=a.prepareNewValue_(i),i!==Ke.UNCHANGED){var l=dp(),c=Za(this),h=c||l?{observableKind:"map",debugObjectName:this.name_,type:Hs,object:this,oldValue:a.value_,name:r,newValue:i}:null;a.setNewValue_(i),c&&es(this,h)}},
  addValue_: function(r,i){var a=this;this.keysAtom_,wl(function(){var p,v=new Iu(i,a.enhancer_,"ObservableMap.key",!1);a.data_.set(r,v),i=v.value_,(p=a.hasMap_.get(r))==null||p.setNewValue_(!0),a.keysAtom_.reportChanged()});var l=dp(),c=Za(this),h=c||l?{observableKind:"map",debugObjectName:this.name_,type:Ou,object:this,name:r,newValue:i}:null;c&&es(this,h)},
  get: function(r){return this.has(r)?this.dehanceValue_(this.data_.get(r).get()):this.dehanceValue_(void 0)},
  dehanceValue_: function(r){return this.dehancer!==void 0?this.dehancer(r):r},
  keys: function(){return this.keysAtom_.reportObserved(),this.data_.keys()},
  values: function(){var r=this,i=this.keys();return aA({next:function(){var l=i.next(),c=l.done,h=l.value;return{done:c,value:c?void 0:r.get(h)}}})},
  entries: function(){var r=this,i=this.keys();return aA({next:function(){var l=i.next(),c=l.done,h=l.value;return{done:c,value:c?void 0:[h,r.get(h)]}}})},
  forEach: function(r,i){for(var a=qd(this),l;!(l=a()).done;){var c=l.value,h=c[0],p=c[1];r.call(i,p,h,this)}},
  merge: function(r){var i=this;return Hu(r)&&(r=new Map(r)),wl(function(){Mu(r)?WY(r).forEach(function(a){return i.set(a,r[a])}):Array.isArray(r)?r.forEach(function(a){var l=a[0],c=a[1];return i.set(l,c)}):bh(r)?(UY(r)||bn(19,r),r.forEach(function(a,l){return i.set(l,a)})):r!=null&&bn(20,r)}),this},
  clear: function(){var r=this;wl(function(){EN(function(){for(var i=qd(r.keys()),a;!(a=i()).done;){var l=a.value;r.delete(l)}})})},
  replace: function(r){var i=this;return wl(function(){for(var a=EX(r),l=new Map,c=!1,h=qd(i.data_.keys()),p;!(p=h()).done;){var v=p.value;if(!a.has(v)){var _=i.delete(v);if(_)c=!0;else{var b=i.data_.get(v);l.set(v,b)}}}for(var C=qd(a.entries()),T;!(T=C()).done;){var P=T.value,w=P[0],$=P[1],I=i.data_.has(w);if(i.set(w,$),i.data_.has(w)){var A=i.data_.get(w);l.set(w,A),I||(c=!0)}}if(!c)if(i.data_.size!==l.size)i.keysAtom_.reportChanged();else for(var k=i.data_.keys(),N=l.keys(),L=k.next(),M=N.next();!L.done;){if(L.value!==M.value){i.keysAtom_.reportChanged();break}L=k.next(),M=N.next()}i.data_=l}),this},
  toString: function(){return"[object ObservableMap]"},
  toJSON: function(){return Array.from(this)},
  observe_: function(r,i){return um(this,r)},
  intercept_: function(r){return lm(this,r)},
  isMobXObservableMap: true,
};


// --- STORE: worldOptions ---
const worldOptions_requestedAllProps = false;

const worldOptions_hasAllProps = false;

const worldOptions_codeGrids = {
  blockCategories: "[]",
  customBlocks: "[]",
};


// --- STORE: world ---
const world_width = 1000;

const world_height = 1000;

const world_terrain = {
  currentTerrainUpdateId: 0,
};

const world_customAssets = {
  updateCounter: 0,
  isUIOpen: false,
};

const world_mapOptionsJSON = "{\"backgroundTerrain\":\"Grass\",\"platformerBackground\":\"sky\",\"bottomTerrain\":\"platformer_stone\",\"gameClockMode\":\"Count Down\",\"countdownTimeMinutes\":59,\"allowedGameClockModeType\":\"liveGame\",\"musicUrl\":\"/assets/map/modes/dontLookDown/music.mp3\",\"presetMusicId\":\"the_shakedown\",\"musicVolume\":56,\"minPlayers\":1,\"teams\":\"Free For All\",\"teamSize\":4,\"teamsNumber\":4,\"splitModeForSpecificTeamAmount\":\"Split Evenly\",\"latePlayersJoinAsSpectators\":false,\"allyIndicator\":\"Disabled\",\"enemyIndicator\":\"Disabled\",\"matchNametagToTeamColor\":false,\"allowGameOwnerToSpectate\":true,\"useInfiniteLives\":true,\"numOfLives\":3,\"healthMode\":\"healthAndShield\",\"maxHealth\":50,\"maxShield\":50,\"startingHealth\":100,\"startingShield\":100,\"startingFragility\":0,\"showHealthAndShield\":false,\"spawnImmunity\":0,\"playerVsPlayerDamageEnabled\":true,\"interactiveItemsSlots\":0,\"infiniteAmmo\":true,\"instantReload\":false,\"allowWeaponDrop\":false,\"allowItemDrop\":false,\"allowResourceDrop\":false,\"weaponRespawnBehavior\":\"Keep\",\"itemRespawnBehavior\":\"Keep\",\"resourceRespawnBehavior\":\"Keep\",\"infiniteDurability\":true,\"droppedItemScope\":\"global\",\"useScoreboard\":true,\"scoreType\":\"Property\",\"scoreResource\":\"cash\",\"propertyResource\":\"height\",\"scoreName\":\"Height (Meters)\",\"scoreGroup\":\"team\",\"sortMode\":\"Highest to lowest\",\"showScoreboardOnGameEnd\":true,\"includeSpectatorsInScoreboard\":false,\"showPlayersPlacement\":true,\"knockoutActivityFeedDisabled\":true,\"dynamicBuildingAllowFloatingBuilds\":true,\"dynamicBuildingHealthMultiplier\":1,\"disableDestructionOfDynamicBuildings\":false,\"grantWhenDynamicBuildingDestroyed\":true,\"maxGravityPerSecond\":10,\"timeToMaxGravityMS\":625,\"yTravelUntilMaxGravity\":3.5,\"jumpHeight\":1.92,\"jumpDurationMS\":400,\"jumpHangTimeMS\":50,\"subsequentJumpMultiplier\":0.66,\"maxJumps\":2,\"wallJumpEnabled\":false,\"lookAroundWithMouse\":false}";


// --- STORE: characters ---
const characters_characters = {
  enhancer_: function Yc(e,t,n){return kE(e)?e:Array.isArray(e)?Pr.array(e,{name:n}):Mu(e)?Pr.object(e,void 0,{name:n}):bh(e)?Pr.map(e,{name:n}):Sl(e)?Pr.set(e,{name:n}):typeof e=="function"&&!Ip(e)&&!$p(e)?uN(e)?sh(e):Pp(n,e):e},
  name_: "ObservableMap",
  interceptors_: undefined,
  changeListeners_: undefined,
  dehancer: undefined,
  has_: function(r){return this.data_.has(r)},
  has: function(r){var i=this;if(!Ke.trackingDerivation)return this.has_(r);var a=this.hasMap_.get(r);if(!a){var l=a=new Iu(this.has_(r),Ny,"ObservableMap.key?",!1);this.hasMap_.set(r,l),kN(l,function(){return i.hasMap_.delete(r)})}return a.get()},
  set: function(r,i){var a=this.has_(r);if(Sa(this)){var l=wa(this,{type:a?Hs:Ou,object:this,newValue:i,name:r});if(!l)return this;i=l.newValue}return a?this.updateValue_(r,i):this.addValue_(r,i),this},
  delete: function(r){var i=this;if(this.keysAtom_,Sa(this)){var a=wa(this,{type:V0,object:this,name:r});if(!a)return!1}if(this.has_(r)){var l=dp(),c=Za(this),h=c||l?{observableKind:"map",debugObjectName:this.name_,type:V0,object:this,oldValue:this.data_.get(r).value_,name:r}:null;return wl(function(){var p;i.keysAtom_.reportChanged(),(p=i.hasMap_.get(r))==null||p.setNewValue_(!1);var v=i.data_.get(r);v.setNewValue_(void 0),i.data_.delete(r)}),c&&es(this,h),!0}return!1},
  updateValue_: function(r,i){var a=this.data_.get(r);if(i=a.prepareNewValue_(i),i!==Ke.UNCHANGED){var l=dp(),c=Za(this),h=c||l?{observableKind:"map",debugObjectName:this.name_,type:Hs,object:this,oldValue:a.value_,name:r,newValue:i}:null;a.setNewValue_(i),c&&es(this,h)}},
  addValue_: function(r,i){var a=this;this.keysAtom_,wl(function(){var p,v=new Iu(i,a.enhancer_,"ObservableMap.key",!1);a.data_.set(r,v),i=v.value_,(p=a.hasMap_.get(r))==null||p.setNewValue_(!0),a.keysAtom_.reportChanged()});var l=dp(),c=Za(this),h=c||l?{observableKind:"map",debugObjectName:this.name_,type:Ou,object:this,name:r,newValue:i}:null;c&&es(this,h)},
  get: function(r){return this.has(r)?this.dehanceValue_(this.data_.get(r).get()):this.dehanceValue_(void 0)},
  dehanceValue_: function(r){return this.dehancer!==void 0?this.dehancer(r):r},
  keys: function(){return this.keysAtom_.reportObserved(),this.data_.keys()},
  values: function(){var r=this,i=this.keys();return aA({next:function(){var l=i.next(),c=l.done,h=l.value;return{done:c,value:c?void 0:r.get(h)}}})},
  entries: function(){var r=this,i=this.keys();return aA({next:function(){var l=i.next(),c=l.done,h=l.value;return{done:c,value:c?void 0:[h,r.get(h)]}}})},
  forEach: function(r,i){for(var a=qd(this),l;!(l=a()).done;){var c=l.value,h=c[0],p=c[1];r.call(i,p,h,this)}},
  merge: function(r){var i=this;return Hu(r)&&(r=new Map(r)),wl(function(){Mu(r)?WY(r).forEach(function(a){return i.set(a,r[a])}):Array.isArray(r)?r.forEach(function(a){var l=a[0],c=a[1];return i.set(l,c)}):bh(r)?(UY(r)||bn(19,r),r.forEach(function(a,l){return i.set(l,a)})):r!=null&&bn(20,r)}),this},
  clear: function(){var r=this;wl(function(){EN(function(){for(var i=qd(r.keys()),a;!(a=i()).done;){var l=a.value;r.delete(l)}})})},
  replace: function(r){var i=this;return wl(function(){for(var a=EX(r),l=new Map,c=!1,h=qd(i.data_.keys()),p;!(p=h()).done;){var v=p.value;if(!a.has(v)){var _=i.delete(v);if(_)c=!0;else{var b=i.data_.get(v);l.set(v,b)}}}for(var C=qd(a.entries()),T;!(T=C()).done;){var P=T.value,w=P[0],$=P[1],I=i.data_.has(w);if(i.set(w,$),i.data_.has(w)){var A=i.data_.get(w);l.set(w,A),I||(c=!0)}}if(!c)if(i.data_.size!==l.size)i.keysAtom_.reportChanged();else for(var k=i.data_.keys(),N=l.keys(),L=k.next(),M=N.next();!L.done;){if(L.value!==M.value){i.keysAtom_.reportChanged();break}L=k.next(),M=N.next()}i.data_=l}),this},
  toString: function(){return"[object ObservableMap]"},
  toJSON: function(){return Array.from(this)},
  observe_: function(r,i){return um(this,r)},
  intercept_: function(r){return lm(this,r)},
  isMobXObservableMap: true,
};


// --- STORE: teams ---
const teams_teams = {
  enhancer_: function Yc(e,t,n){return kE(e)?e:Array.isArray(e)?Pr.array(e,{name:n}):Mu(e)?Pr.object(e,void 0,{name:n}):bh(e)?Pr.map(e,{name:n}):Sl(e)?Pr.set(e,{name:n}):typeof e=="function"&&!Ip(e)&&!$p(e)?uN(e)?sh(e):Pp(n,e):e},
  name_: "ObservableMap",
  interceptors_: undefined,
  changeListeners_: undefined,
  dehancer: undefined,
  has_: function(r){return this.data_.has(r)},
  has: function(r){var i=this;if(!Ke.trackingDerivation)return this.has_(r);var a=this.hasMap_.get(r);if(!a){var l=a=new Iu(this.has_(r),Ny,"ObservableMap.key?",!1);this.hasMap_.set(r,l),kN(l,function(){return i.hasMap_.delete(r)})}return a.get()},
  set: function(r,i){var a=this.has_(r);if(Sa(this)){var l=wa(this,{type:a?Hs:Ou,object:this,newValue:i,name:r});if(!l)return this;i=l.newValue}return a?this.updateValue_(r,i):this.addValue_(r,i),this},
  delete: function(r){var i=this;if(this.keysAtom_,Sa(this)){var a=wa(this,{type:V0,object:this,name:r});if(!a)return!1}if(this.has_(r)){var l=dp(),c=Za(this),h=c||l?{observableKind:"map",debugObjectName:this.name_,type:V0,object:this,oldValue:this.data_.get(r).value_,name:r}:null;return wl(function(){var p;i.keysAtom_.reportChanged(),(p=i.hasMap_.get(r))==null||p.setNewValue_(!1);var v=i.data_.get(r);v.setNewValue_(void 0),i.data_.delete(r)}),c&&es(this,h),!0}return!1},
  updateValue_: function(r,i){var a=this.data_.get(r);if(i=a.prepareNewValue_(i),i!==Ke.UNCHANGED){var l=dp(),c=Za(this),h=c||l?{observableKind:"map",debugObjectName:this.name_,type:Hs,object:this,oldValue:a.value_,name:r,newValue:i}:null;a.setNewValue_(i),c&&es(this,h)}},
  addValue_: function(r,i){var a=this;this.keysAtom_,wl(function(){var p,v=new Iu(i,a.enhancer_,"ObservableMap.key",!1);a.data_.set(r,v),i=v.value_,(p=a.hasMap_.get(r))==null||p.setNewValue_(!0),a.keysAtom_.reportChanged()});var l=dp(),c=Za(this),h=c||l?{observableKind:"map",debugObjectName:this.name_,type:Ou,object:this,name:r,newValue:i}:null;c&&es(this,h)},
  get: function(r){return this.has(r)?this.dehanceValue_(this.data_.get(r).get()):this.dehanceValue_(void 0)},
  dehanceValue_: function(r){return this.dehancer!==void 0?this.dehancer(r):r},
  keys: function(){return this.keysAtom_.reportObserved(),this.data_.keys()},
  values: function(){var r=this,i=this.keys();return aA({next:function(){var l=i.next(),c=l.done,h=l.value;return{done:c,value:c?void 0:r.get(h)}}})},
  entries: function(){var r=this,i=this.keys();return aA({next:function(){var l=i.next(),c=l.done,h=l.value;return{done:c,value:c?void 0:[h,r.get(h)]}}})},
  forEach: function(r,i){for(var a=qd(this),l;!(l=a()).done;){var c=l.value,h=c[0],p=c[1];r.call(i,p,h,this)}},
  merge: function(r){var i=this;return Hu(r)&&(r=new Map(r)),wl(function(){Mu(r)?WY(r).forEach(function(a){return i.set(a,r[a])}):Array.isArray(r)?r.forEach(function(a){var l=a[0],c=a[1];return i.set(l,c)}):bh(r)?(UY(r)||bn(19,r),r.forEach(function(a,l){return i.set(l,a)})):r!=null&&bn(20,r)}),this},
  clear: function(){var r=this;wl(function(){EN(function(){for(var i=qd(r.keys()),a;!(a=i()).done;){var l=a.value;r.delete(l)}})})},
  replace: function(r){var i=this;return wl(function(){for(var a=EX(r),l=new Map,c=!1,h=qd(i.data_.keys()),p;!(p=h()).done;){var v=p.value;if(!a.has(v)){var _=i.delete(v);if(_)c=!0;else{var b=i.data_.get(v);l.set(v,b)}}}for(var C=qd(a.entries()),T;!(T=C()).done;){var P=T.value,w=P[0],$=P[1],I=i.data_.has(w);if(i.set(w,$),i.data_.has(w)){var A=i.data_.get(w);l.set(w,A),I||(c=!0)}}if(!c)if(i.data_.size!==l.size)i.keysAtom_.reportChanged();else for(var k=i.data_.keys(),N=l.keys(),L=k.next(),M=N.next();!L.done;){if(L.value!==M.value){i.keysAtom_.reportChanged();break}L=k.next(),M=N.next()}i.data_=l}),this},
  toString: function(){return"[object ObservableMap]"},
  toJSON: function(){return Array.from(this)},
  observe_: function(r,i){return um(this,r)},
  intercept_: function(r){return lm(this,r)},
  isMobXObservableMap: true,
};

const teams_updateCounter = 61;


// --- STORE: session ---
const session_phaseChangedAt = 1785948317609;

const session_mapCreatorRoleLevel = 90;

const session_gameSession = {
  phase: "countdown",
  countdownEnd: 0,
  resultsEnd: 0,
};

const session_globalPermissions = {
  adding: false,
  removing: false,
  editing: false,
  manageCodeGrids: false,
};

const session_amIGameOwner = false;

const session_ownerRole = "player";

const session_gameOwnerId = "6a7360808ad88c431facec76";

const session_mapStyle = "platformer";

const session_version = "published";

const session_modeType = "liveGame";

const session_gameTime = 1785949507580;

const session_phaseChangedAtServerAt = 1785946261242;

const session_gameTimeLastUpdateAt = 1785949507110;

const session_loadingPhase = false;

const session_phase = "preGame";

const session_duringTransition = false;

const session_gameClockDuration = "";

const session_canAddGameTime = false;

const session_cosmosBlocked = false;

const session_allowGoogleTranslate = false;


// --- STORE: gui ---
const gui_none = {
  screen: "startScreen",
  duringGameScreenVisible: false,
};

const gui_modals = {
  cosmosModalOpen: false,
  switchToRegisterScreenWhenCosmosModalOpens: false,
};

const gui_damageIndicator = {
  type: "s",
  show: false,
};

const gui_bottomInGamePrimaryContent = {
  interactionWantsToBeVisible: false,
  prioritizeInteraction: true,
};

const gui_achievement = {
  id: "",
  key: "",
};

const gui_showingGrid = false;

const gui_guiSlotsChangeCounter = 3;

const gui_selectedPlayerId = "";


// --- STORE: matchmaker ---
const matchmaker_gameCode = "445745";


// --- STORE: activityFeed ---

// --- STORE: editing ---
const editing_gridSnap = 0;

const editing_showMemoryBarAtAllTimes = false;

const editing_accessPoints = {
  enhancer_: function Yc(e,t,n){return kE(e)?e:Array.isArray(e)?Pr.array(e,{name:n}):Mu(e)?Pr.object(e,void 0,{name:n}):bh(e)?Pr.map(e,{name:n}):Sl(e)?Pr.set(e,{name:n}):typeof e=="function"&&!Ip(e)&&!$p(e)?uN(e)?sh(e):Pp(n,e):e},
  name_: "ObservableMap",
  interceptors_: undefined,
  changeListeners_: undefined,
  dehancer: undefined,
  has_: function(r){return this.data_.has(r)},
  has: function(r){var i=this;if(!Ke.trackingDerivation)return this.has_(r);var a=this.hasMap_.get(r);if(!a){var l=a=new Iu(this.has_(r),Ny,"ObservableMap.key?",!1);this.hasMap_.set(r,l),kN(l,function(){return i.hasMap_.delete(r)})}return a.get()},
  set: function(r,i){var a=this.has_(r);if(Sa(this)){var l=wa(this,{type:a?Hs:Ou,object:this,newValue:i,name:r});if(!l)return this;i=l.newValue}return a?this.updateValue_(r,i):this.addValue_(r,i),this},
  delete: function(r){var i=this;if(this.keysAtom_,Sa(this)){var a=wa(this,{type:V0,object:this,name:r});if(!a)return!1}if(this.has_(r)){var l=dp(),c=Za(this),h=c||l?{observableKind:"map",debugObjectName:this.name_,type:V0,object:this,oldValue:this.data_.get(r).value_,name:r}:null;return wl(function(){var p;i.keysAtom_.reportChanged(),(p=i.hasMap_.get(r))==null||p.setNewValue_(!1);var v=i.data_.get(r);v.setNewValue_(void 0),i.data_.delete(r)}),c&&es(this,h),!0}return!1},
  updateValue_: function(r,i){var a=this.data_.get(r);if(i=a.prepareNewValue_(i),i!==Ke.UNCHANGED){var l=dp(),c=Za(this),h=c||l?{observableKind:"map",debugObjectName:this.name_,type:Hs,object:this,oldValue:a.value_,name:r,newValue:i}:null;a.setNewValue_(i),c&&es(this,h)}},
  addValue_: function(r,i){var a=this;this.keysAtom_,wl(function(){var p,v=new Iu(i,a.enhancer_,"ObservableMap.key",!1);a.data_.set(r,v),i=v.value_,(p=a.hasMap_.get(r))==null||p.setNewValue_(!0),a.keysAtom_.reportChanged()});var l=dp(),c=Za(this),h=c||l?{observableKind:"map",debugObjectName:this.name_,type:Ou,object:this,name:r,newValue:i}:null;c&&es(this,h)},
  get: function(r){return this.has(r)?this.dehanceValue_(this.data_.get(r).get()):this.dehanceValue_(void 0)},
  dehanceValue_: function(r){return this.dehancer!==void 0?this.dehancer(r):r},
  keys: function(){return this.keysAtom_.reportObserved(),this.data_.keys()},
  values: function(){var r=this,i=this.keys();return aA({next:function(){var l=i.next(),c=l.done,h=l.value;return{done:c,value:c?void 0:r.get(h)}}})},
  entries: function(){var r=this,i=this.keys();return aA({next:function(){var l=i.next(),c=l.done,h=l.value;return{done:c,value:c?void 0:[h,r.get(h)]}}})},
  forEach: function(r,i){for(var a=qd(this),l;!(l=a()).done;){var c=l.value,h=c[0],p=c[1];r.call(i,p,h,this)}},
  merge: function(r){var i=this;return Hu(r)&&(r=new Map(r)),wl(function(){Mu(r)?WY(r).forEach(function(a){return i.set(a,r[a])}):Array.isArray(r)?r.forEach(function(a){var l=a[0],c=a[1];return i.set(l,c)}):bh(r)?(UY(r)||bn(19,r),r.forEach(function(a,l){return i.set(l,a)})):r!=null&&bn(20,r)}),this},
  clear: function(){var r=this;wl(function(){EN(function(){for(var i=qd(r.keys()),a;!(a=i()).done;){var l=a.value;r.delete(l)}})})},
  replace: function(r){var i=this;return wl(function(){for(var a=EX(r),l=new Map,c=!1,h=qd(i.data_.keys()),p;!(p=h()).done;){var v=p.value;if(!a.has(v)){var _=i.delete(v);if(_)c=!0;else{var b=i.data_.get(v);l.set(v,b)}}}for(var C=qd(a.entries()),T;!(T=C()).done;){var P=T.value,w=P[0],$=P[1],I=i.data_.has(w);if(i.set(w,$),i.data_.has(w)){var A=i.data_.get(w);l.set(w,A),I||(c=!0)}}if(!c)if(i.data_.size!==l.size)i.keysAtom_.reportChanged();else for(var k=i.data_.keys(),N=l.keys(),L=k.next(),M=N.next();!L.done;){if(L.value!==M.value){i.keysAtom_.reportChanged();break}L=k.next(),M=N.next()}i.data_=l}),this},
  toString: function(){return"[object ObservableMap]"},
  toJSON: function(){return Array.from(this)},
  observe_: function(r,i){return um(this,r)},
  intercept_: function(r){return lm(this,r)},
  isMobXObservableMap: true,
};


// --- STORE: hooks ---
const hooks_hookJSON = "{\"hooks\":[{\"key\":\"assignmentSummitGoal\",\"type\":\"selectBox\",\"options\":{\"options\":[\"Summit 2\",\"Summit 3\",\"Summit 4\",\"Summit 5\",\"Summit 6\",\"The Very Top!\"],\"defaultOption\":\"Summit 3\"},\"displayName\":\"Summit Goal\",\"displayDescription\":\"Students complete the assignment by reaching the selected summit\",\"hiddenScenarios\":[{\"name\":\"Live Game\",\"conditions\":[{\"id\":\"O5thwxk-L2oFRMoe2Hjpa\",\"type\":\"modeType\",\"options\":{\"compare\":\"EQUAL\",\"mode\":\"liveGame\"}}]}]},{\"key\":\"assignmentQuestionGoal\",\"type\":\"number\",\"options\":{\"min\":5,\"max\":1000,\"defaultValue\":75,\"step\":1},\"displayName\":\"Question Goal\",\"displayDescription\":\"Alternatively, the number of questions to answer correctly to complete the assignment\",\"hiddenScenarios\":[{\"name\":\"Live Game\",\"conditions\":[{\"id\":\"WSQ7C4vqBRyo4Oe5dOtLW\",\"type\":\"modeType\",\"options\":{\"compare\":\"EQUAL\",\"mode\":\"liveGame\"}}]}]},{\"key\":\"kit\",\"type\":\"kit\",\"options\":{}},{\"key\":\"gameDuration\",\"type\":\"number\",\"options\":{\"min\":3,\"max\":59,\"defaultValue\":10,\"step\":1},\"displayName\":\"Game Duration (Minutes)\",\"displayDescription\":\"\",\"hiddenScenarios\":[{\"name\":\"Assignment\",\"conditions\":[{\"id\":\"d41EbNHOV_KWUir5qWCBt\",\"type\":\"modeType\",\"options\":{\"compare\":\"EQUAL\",\"mode\":\"assignment\"}}]}]},{\"key\":\"checkpoints\",\"type\":\"selectBox\",\"options\":{\"options\":[\"Off\",\"On\"],\"defaultOption\":\"Off\"},\"displayName\":\"Checkpoints\",\"displayDescription\":\"When players fall, they'll respawn at their last summit\"},{\"key\":\"energyPerQuestion\",\"type\":\"number\",\"options\":{\"min\":100,\"max\":10000,\"defaultValue\":1000,\"step\":1},\"displayDescription\":\"More energy allows players to move further for each question answered correctly\",\"displayName\":\"Energy Per Question\"}]}";


// --- STORE: assignment ---
const assignment_objective = "";

const assignment_percentageComplete = 0;

const assignment_hasSavedProgress = false;

window.stores.phaser window.unsafeWindow?.stores || window.stores;
