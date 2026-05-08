(function(){
    var script = {
 "mouseWheelEnabled": true,
 "buttonToggleMute": "this.Button_E034B9BB_C1CB_F8AA_41DB_03DA5E4EDD7C",
 "paddingBottom": 0,
 "children": [
  "this.MainViewer",
  "this.Container_E034C9BB_C1CB_F8AA_41DD_388A86F3EE00",
  "this.Container_E5FE5EE1_C1DA_F8D6_41D0_8876CEFE01DA",
  "this.Image_E4D0FE03_C1DB_5B5A_4180_91F6DB46D02D"
 ],
 "backgroundPreloadEnabled": true,
 "id": "rootPlayer",
 "desktopMipmappingEnabled": false,
 "width": "100%",
 "verticalAlign": "top",
 "start": "this.playAudioList([this.audio_38D453B0_089C_49CA_4195_A8DB6E5D8B50]); this.init(); this.visibleComponentsIfPlayerFlagEnabled([this.Button_E03489BB_C1CB_F8AA_41B6_C870465A9D12], 'gyroscopeAvailable'); if(!this.get('fullscreenAvailable')) { [this.Button_E03499BB_C1CB_F8AA_41D3_4FE9257021E4,this.Button_E034D9BB_C1CB_F8AA_41E2_B095A959D2D2].forEach(function(component) { component.set('visible', false); }) }",
 "contentOpaque": false,
 "definitions": [{
 "class": "MediaAudio",
 "autoplay": true,
 "id": "audio_38D453B0_089C_49CA_4195_A8DB6E5D8B50",
 "audio": {
  "mp3Url": "media/audio_38D453B0_089C_49CA_4195_A8DB6E5D8B50.mp3",
  "class": "AudioResource",
  "oggUrl": "media/audio_38D453B0_089C_49CA_4195_A8DB6E5D8B50.ogg"
 },
 "data": {
  "label": "Ambaseel"
 }
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -131.99,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_3664D5BE_099C_C939_416C_B47FB27ED0CE"
},
{
 "label": "G _ 001",
 "id": "panorama_09A20795_0764_49F4_4181_1C753BA2B68F",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": -164.44,
   "yaw": 6.97,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_09533184_0764_49D4_4199_779FAE473EA3"
  },
  {
   "backwardYaw": -32.28,
   "yaw": -53.75,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_09506697_0764_4BF3_4194_38CAF78B4C61"
  }
 ],
 "thumbnailUrl": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_t.jpg",
 "partial": false,
 "overlays": [
  "this.overlay_151F4ABD_076C_5B34_4191_234CF6269752",
  "this.overlay_1499B392_076C_C9CC_4199_B5C0589C8FE1"
 ],
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "width": 1536,
      "colCount": 3,
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "width": 1536,
      "colCount": 3,
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "width": 1536,
      "colCount": 3,
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "width": 1536,
      "colCount": 3,
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "width": 1536,
      "colCount": 3,
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "width": 1536,
      "colCount": 3,
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "thumbnailUrl": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_t.jpg"
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "label": "G _ 006",
 "id": "panorama_095003E3_0764_494C_4180_81434623695D",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": 170.38,
   "yaw": 8.21,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_0950A7F4_0764_4934_418C_0B6C44B38002"
  },
  {
   "backwardYaw": -7.58,
   "yaw": 173.51,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_095E3BE1_0764_594F_4161_2B6E77D284DB"
  }
 ],
 "thumbnailUrl": "media/panorama_095003E3_0764_494C_4180_81434623695D_t.jpg",
 "partial": false,
 "overlays": [
  "this.overlay_11E4FF2B_077B_FADC_4161_53D6D7E1DEBB",
  "this.overlay_107DD87C_077C_4734_4153_0D03203C32D6"
 ],
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_095003E3_0764_494C_4180_81434623695D_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_095003E3_0764_494C_4180_81434623695D_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_095003E3_0764_494C_4180_81434623695D_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_095003E3_0764_494C_4180_81434623695D_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_095003E3_0764_494C_4180_81434623695D_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_095003E3_0764_494C_4180_81434623695D_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_095003E3_0764_494C_4180_81434623695D_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_095003E3_0764_494C_4180_81434623695D_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_095003E3_0764_494C_4180_81434623695D_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_095003E3_0764_494C_4180_81434623695D_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_095003E3_0764_494C_4180_81434623695D_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_095003E3_0764_494C_4180_81434623695D_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "thumbnailUrl": "media/panorama_095003E3_0764_494C_4180_81434623695D_t.jpg"
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -12.95,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_36B0757D_099C_C93B_417B_02023D5DCF1F"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_09A20795_0764_49F4_4181_1C753BA2B68F_camera",
 "displayMovements": [
  {
   "duration": 1000,
   "class": "TargetRotationalCameraDisplayMovement",
   "easing": "linear"
  },
  {
   "targetStereographicFactor": 0,
   "duration": 3000,
   "class": "TargetRotationalCameraDisplayMovement",
   "targetPitch": 0,
   "easing": "cubic_in_out"
  }
 ],
 "displayOriginPosition": {
  "hfov": 165,
  "yaw": 0,
  "class": "RotationalCameraDisplayPosition",
  "pitch": -90,
  "stereographicFactor": 1
 }
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_154CA396_08E5_C9F7_4195_A380F78BF132_camera"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -86.92,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_35289543_099C_C94E_419F_F58C9908BD2E"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -22.51,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_37C1E5E0_099C_C949_4185_F0ABF17DB52E"
},
{
 "label": "D _ 001",
 "id": "panorama_249A6590_08A4_C9CA_418B_0482F591060D",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": 93.08,
   "yaw": -90.75,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_2F067956_08A4_3976_4193_2CE251F8CFCA"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_245C3860_08A7_C74A_419E_6FB94BD78B25"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_154CA396_08E5_C9F7_4195_A380F78BF132"
  }
 ],
 "thumbnailUrl": "media/panorama_249A6590_08A4_C9CA_418B_0482F591060D_t.jpg",
 "partial": false,
 "overlays": [
  "this.overlay_216B98A5_08AC_47CA_419B_9B631DBF5A53",
  "this.overlay_2255582F_08AC_C6D6_4159_2C5304A7AF1A",
  "this.overlay_398F2F72_096C_7949_419D_84ACA071B919"
 ],
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_249A6590_08A4_C9CA_418B_0482F591060D_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_249A6590_08A4_C9CA_418B_0482F591060D_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_249A6590_08A4_C9CA_418B_0482F591060D_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_249A6590_08A4_C9CA_418B_0482F591060D_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_249A6590_08A4_C9CA_418B_0482F591060D_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_249A6590_08A4_C9CA_418B_0482F591060D_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_249A6590_08A4_C9CA_418B_0482F591060D_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_249A6590_08A4_C9CA_418B_0482F591060D_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_249A6590_08A4_C9CA_418B_0482F591060D_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_249A6590_08A4_C9CA_418B_0482F591060D_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_249A6590_08A4_C9CA_418B_0482F591060D_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_249A6590_08A4_C9CA_418B_0482F591060D_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "thumbnailUrl": "media/panorama_249A6590_08A4_C9CA_418B_0482F591060D_t.jpg"
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "label": "F _ 007",
 "id": "panorama_154CA396_08E5_C9F7_4195_A380F78BF132",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": 3.29,
   "yaw": 177.18,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_09509C0E_0764_3ED4_4191_29013B1A1609"
  },
  {
   "backwardYaw": 2.49,
   "yaw": -3.92,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC"
  },
  {
   "backwardYaw": -92.93,
   "yaw": -154.75,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_2F067956_08A4_3976_4193_2CE251F8CFCA"
  },
  {
   "backwardYaw": -168.99,
   "yaw": -168.64,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003"
  },
  {
   "backwardYaw": -171.07,
   "yaw": 150.95,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_215FE1E1_08AC_C94A_419B_A2008A1B2FE9"
  },
  {
   "backwardYaw": 167.74,
   "yaw": -68.96,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67"
  },
  {
   "backwardYaw": 8.72,
   "yaw": -6.25,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0"
  }
 ],
 "thumbnailUrl": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_t.jpg",
 "partial": false,
 "overlays": [
  "this.overlay_2BE1D70B_08BC_4ADE_4140_9D225E5153B3",
  "this.overlay_2D61D3BA_08BC_493E_419D_F431B5053376",
  "this.overlay_2DEC5E33_08BC_5ACE_4180_91EB73CA5FD5",
  "this.overlay_2BE0320B_08BD_CADE_41A0_3C4FE381197D",
  "this.overlay_2DDCA77F_08A4_4936_4199_9A09FDF7568E",
  "this.overlay_2E60835A_08A4_C97E_4184_57D256A1C80E",
  "this.overlay_3A880F75_0964_794A_4162_406146ECB067"
 ],
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "thumbnailUrl": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_t.jpg"
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -13.6,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_343E340E_099C_CED9_4193_BE7D0237BDB4"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 25.25,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_346B5425_099C_CECA_419C_131611584E7B"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 136.85,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_35752567_099C_C957_419A_DD71E8A4F78D"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 100.7,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_356BB561_099C_C94A_419A_BF580EB8BFA8"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 173.75,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_3416A3F9_099C_C93B_4198_EDBD5CE3BE45"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -177.51,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_35D2C4BD_099C_CF3B_41A0_8F99F72DB3B6"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -78.13,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_3628B5A9_099C_C9DB_4189_4EA0E50B116D"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 8.93,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_35FD7503_099C_CECF_4187_DE2985F6B600"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 162.19,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_363895AE_099C_C9D9_41A0_6CBE6BFA086E"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 46.96,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_3451F41A_099C_CEF9_419A_CF1F7DC22607"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67_camera"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 174.9,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_36A78578_099C_C939_418B_17D9618D9C9B"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 111.04,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_37B145DB_099C_C97F_4180_0DC93B56228A"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 91.22,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_361EA5A3_099C_C9CF_4198_29DE2DDD3ED8"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -176.72,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_35490556_099C_C976_4190_8061C97A4B84"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC_camera"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 172.42,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_37E3C5EB_099C_C95F_419E_DB506E164A71"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 87.07,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_35DC14D3_099C_CF4F_41A0_E10A88530D3C"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 176.08,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_34317409_099C_CEDB_419B_8A9649D2B88D"
},
{
 "label": "Secretariat_Pano_001",
 "id": "panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": -68.96,
   "yaw": 167.74,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_154CA396_08E5_C9F7_4195_A380F78BF132"
  },
  {
   "backwardYaw": 157.49,
   "yaw": -133.04,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_2F067956_08A4_3976_4193_2CE251F8CFCA"
  }
 ],
 "thumbnailUrl": "media/panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67_t.jpg",
 "partial": false,
 "overlays": [
  "this.overlay_2D16ECA2_08BD_DFCE_4186_D5669D6F96BA",
  "this.overlay_2D193C15_08BC_7ECA_4191_F67B94014F59"
 ],
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "thumbnailUrl": "media/panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67_t.jpg"
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "label": "F _ 005",
 "id": "panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": 80.26,
   "yaw": -176.17,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF"
  },
  {
   "backwardYaw": -3.92,
   "yaw": 2.49,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_154CA396_08E5_C9F7_4195_A380F78BF132"
  },
  {
   "backwardYaw": 166.4,
   "yaw": 4.9,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0"
  }
 ],
 "thumbnailUrl": "media/panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC_t.jpg",
 "partial": false,
 "overlays": [
  "this.overlay_2A36F56D_089C_495A_419E_DE18E7E67065",
  "this.overlay_2A1361C5_08A4_494A_417E_4CBD3C60D58F",
  "this.overlay_2C5CD4B9_08A4_CF3A_4195_5B297F47E845"
 ],
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "thumbnailUrl": "media/panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC_t.jpg"
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -9.62,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_37D355E6_099C_C949_4178_90AB21655992"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -175.88,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_364AE5B3_099C_C9CF_4198_E03D2B9FC55C"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_09506697_0764_4BF3_4194_38CAF78B4C61_camera"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_095003E3_0764_494C_4180_81434623695D_camera"
},
{
 "label": "STC_Pano_002",
 "id": "panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_09509C0E_0764_3ED4_4191_29013B1A1609"
  },
  {
   "backwardYaw": -0.21,
   "yaw": 4.12,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_087EA2BE_0764_4B34_410A_869B481F27A0"
  }
 ],
 "thumbnailUrl": "media/panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A_t.jpg",
 "partial": false,
 "overlays": [
  "this.overlay_10BAE921_0764_46CC_4188_AC63C1AC3FD4",
  "this.overlay_1E786E94_0764_DBF5_417F_AEA97C809B5C"
 ],
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "thumbnailUrl": "media/panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A_t.jpg"
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A_camera"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -99.74,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_342AC404_099C_CEC9_415A_8F0727DE6238"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -12.26,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_350EF519_099C_CEFB_4136_AD9490D2D3C8"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 77.91,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_35B0048D_099C_CFDB_4181_BDD49AF26183"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 177.47,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_378555C9_099C_C95B_4193_ADD274145503"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 11.01,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_35ECD4E9_099C_CF5B_4154_5945D25EDE6C"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -171.79,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_35830430_099C_CEC9_4191_016E903051D1"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_154EA124_08E4_C6CB_418F_77BCF47DA002_camera"
},
{
 "label": "G _ 003",
 "id": "panorama_09506697_0764_4BF3_4194_38CAF78B4C61",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": -53.75,
   "yaw": -32.28,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_09A20795_0764_49F4_4181_1C753BA2B68F"
  },
  {
   "backwardYaw": -102.09,
   "yaw": -102.09,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_09533184_0764_49D4_4199_779FAE473EA3"
  }
 ],
 "thumbnailUrl": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_t.jpg",
 "partial": false,
 "overlays": [
  "this.overlay_149C4836_076C_C734_418A_F1BD56735C5E",
  "this.overlay_13C5B490_076C_4FCD_4199_B70D9ADA2EF8"
 ],
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "width": 1536,
      "colCount": 3,
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "width": 1536,
      "colCount": 3,
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "width": 1536,
      "colCount": 3,
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "width": 1536,
      "colCount": 3,
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "width": 1536,
      "colCount": 3,
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "width": 1536,
      "colCount": 3,
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "thumbnailUrl": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_t.jpg"
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_09533184_0764_49D4_4199_779FAE473EA3_camera"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 94.08,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_344B2414_099C_CEC9_4195_84394FD45049"
},
{
 "label": "F _ 002",
 "id": "panorama_154EA124_08E4_C6CB_418F_77BCF47DA002",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": -79.3,
   "yaw": 101.87,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_154E8D37_08E4_5934_418B_E927DD339473"
  },
  {
   "backwardYaw": -43.15,
   "yaw": -5.1,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_157134D2_08E4_CF4C_4145_8D870B9619D8"
  }
 ],
 "thumbnailUrl": "media/panorama_154EA124_08E4_C6CB_418F_77BCF47DA002_t.jpg",
 "partial": false,
 "overlays": [
  "this.overlay_171B5725_089C_CAD5_4175_82779E67A5A6",
  "this.overlay_2A593CB0_089C_3FCB_4190_BA322DFB6F50",
  "this.overlay_29C6293B_089F_D93E_419D_FA99759383FC"
 ],
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154EA124_08E4_C6CB_418F_77BCF47DA002_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154EA124_08E4_C6CB_418F_77BCF47DA002_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154EA124_08E4_C6CB_418F_77BCF47DA002_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154EA124_08E4_C6CB_418F_77BCF47DA002_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154EA124_08E4_C6CB_418F_77BCF47DA002_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154EA124_08E4_C6CB_418F_77BCF47DA002_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154EA124_08E4_C6CB_418F_77BCF47DA002_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154EA124_08E4_C6CB_418F_77BCF47DA002_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154EA124_08E4_C6CB_418F_77BCF47DA002_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154EA124_08E4_C6CB_418F_77BCF47DA002_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154EA124_08E4_C6CB_418F_77BCF47DA002_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154EA124_08E4_C6CB_418F_77BCF47DA002_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "thumbnailUrl": "media/panorama_154EA124_08E4_C6CB_418F_77BCF47DA002_t.jpg"
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 147.72,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_37A745D5_099C_C94B_419F_EC4973492BE2"
},
{
 "label": "G _ 002",
 "id": "panorama_09533184_0764_49D4_4199_779FAE473EA3",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": 6.97,
   "yaw": -164.44,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_09A20795_0764_49F4_4181_1C753BA2B68F"
  },
  {
   "backwardYaw": -172.43,
   "yaw": 3.28,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_095E3BE1_0764_594F_4161_2B6E77D284DB"
  },
  {
   "backwardYaw": -102.09,
   "yaw": -102.09,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_09506697_0764_4BF3_4194_38CAF78B4C61"
  }
 ],
 "thumbnailUrl": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_t.jpg",
 "partial": false,
 "overlays": [
  "this.overlay_14D9AF3E_076C_5934_4188_CA8CF1AD5D03",
  "this.overlay_136DBAD0_076D_FB4D_419B_2F06FC86D6A0",
  "this.overlay_149E36CF_076C_4B54_415F_6E49D77721EC"
 ],
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "width": 1536,
      "colCount": 3,
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "width": 1536,
      "colCount": 3,
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "width": 1536,
      "colCount": 3,
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "width": 1536,
      "colCount": 3,
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "width": 1536,
      "colCount": 3,
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "width": 1536,
      "colCount": 3,
      "height": 1536,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "thumbnailUrl": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_t.jpg"
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_157134D2_08E4_CF4C_4145_8D870B9619D8_camera"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -29.05,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_341DF3FE_099C_C939_4187_4AC11080E1A0"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -171.49,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_36C25583_099C_C9CF_4173_F38109F8F1AD"
},
{
 "label": "F _ 001",
 "id": "panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": -176.17,
   "yaw": 80.26,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC"
  },
  {
   "backwardYaw": -88.78,
   "yaw": -2.89,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_095E3BE1_0764_594F_4161_2B6E77D284DB"
  },
  {
   "backwardYaw": 101.87,
   "yaw": -79.3,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_154EA124_08E4_C6CB_418F_77BCF47DA002"
  }
 ],
 "thumbnailUrl": "media/panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF_t.jpg",
 "partial": false,
 "overlays": [
  "this.overlay_16535896_08E4_47F7_4185_85060E4122AC",
  "this.overlay_16C9871C_08E4_4AFB_417D_3FC2FDA5A65E",
  "this.overlay_29535B78_089B_D93B_4192_78133FF7FA70"
 ],
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "thumbnailUrl": "media/panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF_t.jpg"
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "label": "F _ 003",
 "id": "panorama_157134D2_08E4_CF4C_4145_8D870B9619D8",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": -40.89,
   "yaw": 35.52,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_154E8D37_08E4_5934_418B_E927DD339473"
  },
  {
   "backwardYaw": -5.1,
   "yaw": -43.15,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_154EA124_08E4_C6CB_418F_77BCF47DA002"
  }
 ],
 "thumbnailUrl": "media/panorama_157134D2_08E4_CF4C_4145_8D870B9619D8_t.jpg",
 "partial": false,
 "overlays": [
  "this.overlay_2941E690_089C_4BCB_4177_15B33ECA3372",
  "this.overlay_29169A3D_089C_7B35_418D_A5A112B041FD"
 ],
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_157134D2_08E4_CF4C_4145_8D870B9619D8_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_157134D2_08E4_CF4C_4145_8D870B9619D8_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_157134D2_08E4_CF4C_4145_8D870B9619D8_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_157134D2_08E4_CF4C_4145_8D870B9619D8_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_157134D2_08E4_CF4C_4145_8D870B9619D8_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_157134D2_08E4_CF4C_4145_8D870B9619D8_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_157134D2_08E4_CF4C_4145_8D870B9619D8_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_157134D2_08E4_CF4C_4145_8D870B9619D8_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_157134D2_08E4_CF4C_4145_8D870B9619D8_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_157134D2_08E4_CF4C_4145_8D870B9619D8_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_157134D2_08E4_CF4C_4145_8D870B9619D8_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_157134D2_08E4_CF4C_4145_8D870B9619D8_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "thumbnailUrl": "media/panorama_157134D2_08E4_CF4C_4145_8D870B9619D8_t.jpg"
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "label": "G _ 007",
 "id": "panorama_0950A7F4_0764_4934_418C_0B6C44B38002",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": 171.6,
   "yaw": 8.51,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_09509C0E_0764_3ED4_4191_29013B1A1609"
  },
  {
   "backwardYaw": 8.21,
   "yaw": 170.38,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_095003E3_0764_494C_4180_81434623695D"
  }
 ],
 "thumbnailUrl": "media/panorama_0950A7F4_0764_4934_418C_0B6C44B38002_t.jpg",
 "partial": false,
 "overlays": [
  "this.overlay_11A2B17F_077C_4934_418C_5652F60EA330",
  "this.overlay_1010A68C_077C_4BD4_4173_2AB1E5A09A22"
 ],
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_0950A7F4_0764_4934_418C_0B6C44B38002_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_0950A7F4_0764_4934_418C_0B6C44B38002_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_0950A7F4_0764_4934_418C_0B6C44B38002_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_0950A7F4_0764_4934_418C_0B6C44B38002_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_0950A7F4_0764_4934_418C_0B6C44B38002_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_0950A7F4_0764_4934_418C_0B6C44B38002_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_0950A7F4_0764_4934_418C_0B6C44B38002_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_0950A7F4_0764_4934_418C_0B6C44B38002_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_0950A7F4_0764_4934_418C_0B6C44B38002_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_0950A7F4_0764_4934_418C_0B6C44B38002_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_0950A7F4_0764_4934_418C_0B6C44B38002_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_0950A7F4_0764_4934_418C_0B6C44B38002_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "thumbnailUrl": "media/panorama_0950A7F4_0764_4934_418C_0B6C44B38002_t.jpg"
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF_camera"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003_camera"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -144.48,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_358EB44D_099C_CF5B_4176_387719CD43D2"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -144.48,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_359A6462_099C_CF49_418D_FA7C23FD0E36"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_camera"
},
{
 "label": "M _ 001",
 "id": "panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_249A6590_08A4_C9CA_418B_0482F591060D"
  },
  {
   "backwardYaw": -168.64,
   "yaw": -168.99,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_154CA396_08E5_C9F7_4195_A380F78BF132"
  },
  {
   "backwardYaw": -2.53,
   "yaw": -30.32,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_245C3860_08A7_C74A_419E_6FB94BD78B25"
  }
 ],
 "thumbnailUrl": "media/panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003_t.jpg",
 "partial": false,
 "overlays": [
  "this.overlay_2485702D_08A4_46DA_4186_69B15D779281",
  "this.overlay_26FDDEB4_08A4_3BCA_4195_86D9C10F7EEA",
  "this.overlay_3946EDF4_096C_D949_4184_A19E9AAED77D"
 ],
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "thumbnailUrl": "media/panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003_t.jpg"
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_09509C0E_0764_3ED4_4191_29013B1A1609_camera"
},
{
 "mouseControlMode": "drag_acceleration",
 "class": "PanoramaPlayer",
 "displayPlaybackBar": true,
 "buttonToggleGyroscope": "this.Button_E03489BB_C1CB_F8AA_41B6_C870465A9D12",
 "touchControlMode": "drag_rotation",
 "gyroscopeEnabled": true,
 "id": "MainViewerPanoramaPlayer",
 "gyroscopeVerticalDraggingEnabled": true,
 "viewerArea": "this.MainViewer",
 "buttonToggleHotspots": "this.Button_E034A9BB_C1CB_F8AA_41D3_9D18C6A23D09"
},
{
 "label": "G _ 004",
 "id": "panorama_095E3BE1_0764_594F_4161_2B6E77D284DB",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": -2.89,
   "yaw": -88.78,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_09A20795_0764_49F4_4181_1C753BA2B68F"
  },
  {
   "backwardYaw": 3.28,
   "yaw": -172.43,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_09533184_0764_49D4_4199_779FAE473EA3"
  },
  {
   "backwardYaw": 173.51,
   "yaw": -7.58,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_095003E3_0764_494C_4180_81434623695D"
  }
 ],
 "thumbnailUrl": "media/panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_t.jpg",
 "partial": false,
 "overlays": [
  "this.overlay_120524AD_0764_4FD4_4177_11F6DB556B90",
  "this.overlay_1114E53A_0764_493D_4171_50D83428A60D",
  "this.overlay_1295AA85_0764_7BD4_4190_6287CEE889E1",
  "this.overlay_1D2EC79D_0764_C9F7_4191_A08C5A6C9517"
 ],
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "thumbnailUrl": "media/panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_t.jpg"
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -176.71,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_35C254A8_099C_CFD9_415C_CE9FD48D4F78"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 126.25,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_35A6E477_099C_CF37_4183_7B6C459E51E7"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_camera"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_245C3860_08A7_C74A_419E_6FB94BD78B25_camera"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 89.25,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_345DD41F_099C_CEF6_4184_3094F1F3B620"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_087EA2BE_0764_4B34_410A_869B481F27A0_camera"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_154E8D37_08E4_5934_418B_E927DD339473_camera"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 177.11,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_35395551_099C_C94B_419A_593BD07FD623"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -175.1,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_3408F3F3_099C_C94F_4177_49C6DBF8274E"
},
{
 "label": "F _ 004",
 "id": "panorama_154E8D37_08E4_5934_418B_E927DD339473",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": 35.52,
   "yaw": -40.89,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_157134D2_08E4_CF4C_4145_8D870B9619D8"
  },
  {
   "backwardYaw": 35.52,
   "yaw": 34.19,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_157134D2_08E4_CF4C_4145_8D870B9619D8"
  }
 ],
 "thumbnailUrl": "media/panorama_154E8D37_08E4_5934_418B_E927DD339473_t.jpg",
 "partial": false,
 "overlays": [
  "this.overlay_29690C47_089C_5F56_4194_6093B112ABE4",
  "this.overlay_2A98443E_089C_CF36_4193_0CD8A895B39C"
 ],
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154E8D37_08E4_5934_418B_E927DD339473_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154E8D37_08E4_5934_418B_E927DD339473_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154E8D37_08E4_5934_418B_E927DD339473_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154E8D37_08E4_5934_418B_E927DD339473_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154E8D37_08E4_5934_418B_E927DD339473_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154E8D37_08E4_5934_418B_E927DD339473_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154E8D37_08E4_5934_418B_E927DD339473_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154E8D37_08E4_5934_418B_E927DD339473_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154E8D37_08E4_5934_418B_E927DD339473_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154E8D37_08E4_5934_418B_E927DD339473_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154E8D37_08E4_5934_418B_E927DD339473_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154E8D37_08E4_5934_418B_E927DD339473_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "thumbnailUrl": "media/panorama_154E8D37_08E4_5934_418B_E927DD339473_t.jpg"
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -2.82,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_36D23589_099C_C9DB_4181_E59EC779ACDC"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 7.57,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_36ECE593_099C_C9CF_418C_0C563B5292DE"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -6.49,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_355B555B_099C_C97E_4180_0290A91ACE6C"
},
{
 "label": "STC_Pano_001",
 "id": "panorama_087EA2BE_0764_4B34_410A_869B481F27A0",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": -17.81,
   "yaw": 167.05,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_09509C0E_0764_3ED4_4191_29013B1A1609"
  },
  {
   "backwardYaw": 4.12,
   "yaw": -0.21,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A"
  }
 ],
 "thumbnailUrl": "media/panorama_087EA2BE_0764_4B34_410A_869B481F27A0_t.jpg",
 "partial": false,
 "overlays": [
  "this.overlay_10E61926_077C_C6D4_4199_F9039AAC25A1",
  "this.overlay_108CA2AD_077B_CBD4_419D_74FA4B33524C"
 ],
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_087EA2BE_0764_4B34_410A_869B481F27A0_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_087EA2BE_0764_4B34_410A_869B481F27A0_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_087EA2BE_0764_4B34_410A_869B481F27A0_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_087EA2BE_0764_4B34_410A_869B481F27A0_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_087EA2BE_0764_4B34_410A_869B481F27A0_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_087EA2BE_0764_4B34_410A_869B481F27A0_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_087EA2BE_0764_4B34_410A_869B481F27A0_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_087EA2BE_0764_4B34_410A_869B481F27A0_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_087EA2BE_0764_4B34_410A_869B481F27A0_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_087EA2BE_0764_4B34_410A_869B481F27A0_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_087EA2BE_0764_4B34_410A_869B481F27A0_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_087EA2BE_0764_4B34_410A_869B481F27A0_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "thumbnailUrl": "media/panorama_087EA2BE_0764_4B34_410A_869B481F27A0_t.jpg"
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0_camera"
},
{
 "label": "D _ 002",
 "id": "panorama_2F067956_08A4_3976_4193_2CE251F8CFCA",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": -85.92,
   "yaw": 48.01,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_245C3860_08A7_C74A_419E_6FB94BD78B25"
  },
  {
   "backwardYaw": -133.04,
   "yaw": 157.49,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67"
  },
  {
   "backwardYaw": -90.75,
   "yaw": 93.08,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_249A6590_08A4_C9CA_418B_0482F591060D"
  },
  {
   "backwardYaw": -154.75,
   "yaw": -92.93,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_154CA396_08E5_C9F7_4195_A380F78BF132"
  }
 ],
 "thumbnailUrl": "media/panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_t.jpg",
 "partial": false,
 "overlays": [
  "this.overlay_2191F852_08AF_C74E_4199_284F3BB28998",
  "this.overlay_21B18794_08AC_49CA_416F_8AA121CBAA95",
  "this.overlay_21BBABB5_08AD_D9CA_417C_89F07E5613DF",
  "this.overlay_39C61E7F_096C_3B37_417E_837E90EFD274"
 ],
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "thumbnailUrl": "media/panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_t.jpg"
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "label": "F _ 006",
 "id": "panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_09509C0E_0764_3ED4_4191_29013B1A1609"
  },
  {
   "backwardYaw": 4.9,
   "yaw": 166.4,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC"
  },
  {
   "backwardYaw": -6.25,
   "yaw": 8.72,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_154CA396_08E5_C9F7_4195_A380F78BF132"
  }
 ],
 "thumbnailUrl": "media/panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0_t.jpg",
 "partial": false,
 "overlays": [
  "this.overlay_2B6E8004_08A4_46CA_419B_82686F0E58E5",
  "this.overlay_2B881C92_08A4_5FCF_4196_8A9C925B0C1F",
  "this.overlay_2BB2326C_08A4_CB5B_419C_339645E5CCC0"
 ],
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "thumbnailUrl": "media/panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0_t.jpg"
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 139.11,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_36970572_099C_C949_415A_862AF5B4BA87"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -8.4,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_3476C42A_099C_CEDE_4166_79C4445FAAF4"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 77.91,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_36FE2598_099C_C9F9_417B_1DD0DB767EA8"
},
{
 "label": "M _ 002",
 "id": "panorama_245C3860_08A7_C74A_419E_6FB94BD78B25",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": -30.32,
   "yaw": -2.53,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_154CA396_08E5_C9F7_4195_A380F78BF132"
  },
  {
   "backwardYaw": 48.01,
   "yaw": -85.92,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_2F067956_08A4_3976_4193_2CE251F8CFCA"
  }
 ],
 "thumbnailUrl": "media/panorama_245C3860_08A7_C74A_419E_6FB94BD78B25_t.jpg",
 "partial": false,
 "overlays": [
  "this.overlay_258250D1_08A4_474A_4198_16B4AAE301C1",
  "this.overlay_258411FE_08A4_C936_4182_BDD49EC84689",
  "this.overlay_39AD3C98_096C_3FFA_4190_3AF3F6535522"
 ],
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_245C3860_08A7_C74A_419E_6FB94BD78B25_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_245C3860_08A7_C74A_419E_6FB94BD78B25_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_245C3860_08A7_C74A_419E_6FB94BD78B25_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_245C3860_08A7_C74A_419E_6FB94BD78B25_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_245C3860_08A7_C74A_419E_6FB94BD78B25_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_245C3860_08A7_C74A_419E_6FB94BD78B25_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_245C3860_08A7_C74A_419E_6FB94BD78B25_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_245C3860_08A7_C74A_419E_6FB94BD78B25_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_245C3860_08A7_C74A_419E_6FB94BD78B25_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_245C3860_08A7_C74A_419E_6FB94BD78B25_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_245C3860_08A7_C74A_419E_6FB94BD78B25_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_245C3860_08A7_C74A_419E_6FB94BD78B25_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "thumbnailUrl": "media/panorama_245C3860_08A7_C74A_419E_6FB94BD78B25_t.jpg"
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 3.83,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_360EC59E_099C_C9F9_4199_E383DE704F62"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -173.03,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_36DC658E_099C_C9D9_4153_168E86715951"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_215FE1E1_08AC_C94A_419B_A2008A1B2FE9_camera"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 179.79,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_3685F56D_099C_C95B_418B_09D868789A9B"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 15.56,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_379685CF_099C_C957_4170_CC3322A939E1"
},
{
 "label": "P _ 001",
 "id": "panorama_215FE1E1_08AC_C94A_419B_A2008A1B2FE9",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": 150.95,
   "yaw": -171.07,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_154CA396_08E5_C9F7_4195_A380F78BF132"
  }
 ],
 "thumbnailUrl": "media/panorama_215FE1E1_08AC_C94A_419B_A2008A1B2FE9_t.jpg",
 "partial": false,
 "overlays": [
  "this.overlay_22A77009_08AB_C6DA_4183_1A64DB562BE7"
 ],
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_215FE1E1_08AC_C94A_419B_A2008A1B2FE9_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_215FE1E1_08AC_C94A_419B_A2008A1B2FE9_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_215FE1E1_08AC_C94A_419B_A2008A1B2FE9_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_215FE1E1_08AC_C94A_419B_A2008A1B2FE9_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_215FE1E1_08AC_C94A_419B_A2008A1B2FE9_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_215FE1E1_08AC_C94A_419B_A2008A1B2FE9_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_215FE1E1_08AC_C94A_419B_A2008A1B2FE9_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_215FE1E1_08AC_C94A_419B_A2008A1B2FE9_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_215FE1E1_08AC_C94A_419B_A2008A1B2FE9_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_215FE1E1_08AC_C94A_419B_A2008A1B2FE9_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_215FE1E1_08AC_C94A_419B_A2008A1B2FE9_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_215FE1E1_08AC_C94A_419B_A2008A1B2FE9_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "thumbnailUrl": "media/panorama_215FE1E1_08AC_C94A_419B_A2008A1B2FE9_t.jpg"
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": -171.28,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_351EA52E_099C_CED9_4199_FB912342AED7"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 149.68,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_365A95B9_099C_C93B_4191_7DE24B233B7E"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_249A6590_08A4_C9CA_418B_0482F591060D_camera"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 11.36,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "camera_367525C4_099C_C949_41A0_A65170E93A4C"
},
{
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence",
  "movements": [
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_in"
   },
   {
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "linear"
   },
   {
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96,
    "easing": "cubic_out"
   }
  ]
 },
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10,
 "id": "panorama_0950A7F4_0764_4934_418C_0B6C44B38002_camera"
},
{
 "label": "G _ 008",
 "id": "panorama_09509C0E_0764_3ED4_4191_29013B1A1609",
 "vfov": 180,
 "adjacentPanoramas": [
  {
   "backwardYaw": 167.05,
   "yaw": -17.81,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_087EA2BE_0764_4B34_410A_869B481F27A0"
  },
  {
   "backwardYaw": 8.51,
   "yaw": 171.6,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_0950A7F4_0764_4934_418C_0B6C44B38002"
  },
  {
   "backwardYaw": 177.18,
   "yaw": 3.29,
   "class": "AdjacentPanorama",
   "distance": 1,
   "panorama": "this.panorama_154CA396_08E5_C9F7_4195_A380F78BF132"
  }
 ],
 "thumbnailUrl": "media/panorama_09509C0E_0764_3ED4_4191_29013B1A1609_t.jpg",
 "partial": false,
 "overlays": [
  "this.overlay_104EB2FC_077F_CB34_417A_72FCCC6E1B46",
  "this.overlay_1022FFAF_077D_D9D4_417E_5DB5023EFE42",
  "this.overlay_1C43771F_0764_4AF3_4115_8DF7835498E8"
 ],
 "pitch": 0,
 "hfovMax": 130,
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09509C0E_0764_3ED4_4191_29013B1A1609_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09509C0E_0764_3ED4_4191_29013B1A1609_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "class": "CubicPanoramaFrame",
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09509C0E_0764_3ED4_4191_29013B1A1609_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09509C0E_0764_3ED4_4191_29013B1A1609_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09509C0E_0764_3ED4_4191_29013B1A1609_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09509C0E_0764_3ED4_4191_29013B1A1609_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09509C0E_0764_3ED4_4191_29013B1A1609_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09509C0E_0764_3ED4_4191_29013B1A1609_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09509C0E_0764_3ED4_4191_29013B1A1609_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09509C0E_0764_3ED4_4191_29013B1A1609_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09509C0E_0764_3ED4_4191_29013B1A1609_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "width": 1024,
      "colCount": 2,
      "height": 1024,
      "tags": "ondemand"
     },
     {
      "url": "media/panorama_09509C0E_0764_3ED4_4191_29013B1A1609_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "width": 512,
      "colCount": 1,
      "height": 512,
      "tags": [
       "ondemand",
       "preload"
      ]
     }
    ]
   },
   "thumbnailUrl": "media/panorama_09509C0E_0764_3ED4_4191_29013B1A1609_t.jpg"
  }
 ],
 "class": "Panorama",
 "hfovMin": "150%",
 "hfov": 360
},
{
 "items": [
  {
   "media": "this.panorama_09A20795_0764_49F4_4181_1C753BA2B68F",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_09A20795_0764_49F4_4181_1C753BA2B68F_camera"
  },
  {
   "media": "this.panorama_09533184_0764_49D4_4199_779FAE473EA3",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_09533184_0764_49D4_4199_779FAE473EA3_camera"
  },
  {
   "media": "this.panorama_09506697_0764_4BF3_4194_38CAF78B4C61",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_09506697_0764_4BF3_4194_38CAF78B4C61_camera"
  },
  {
   "media": "this.panorama_095E3BE1_0764_594F_4161_2B6E77D284DB",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_camera"
  },
  {
   "media": "this.panorama_095003E3_0764_494C_4180_81434623695D",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_095003E3_0764_494C_4180_81434623695D_camera"
  },
  {
   "media": "this.panorama_0950A7F4_0764_4934_418C_0B6C44B38002",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_0950A7F4_0764_4934_418C_0B6C44B38002_camera"
  },
  {
   "media": "this.panorama_09509C0E_0764_3ED4_4191_29013B1A1609",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_09509C0E_0764_3ED4_4191_29013B1A1609_camera"
  },
  {
   "media": "this.panorama_087EA2BE_0764_4B34_410A_869B481F27A0",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_087EA2BE_0764_4B34_410A_869B481F27A0_camera"
  },
  {
   "media": "this.panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A_camera"
  },
  {
   "media": "this.panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67_camera"
  },
  {
   "media": "this.panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF_camera"
  },
  {
   "media": "this.panorama_154EA124_08E4_C6CB_418F_77BCF47DA002",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 12)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_154EA124_08E4_C6CB_418F_77BCF47DA002_camera"
  },
  {
   "media": "this.panorama_157134D2_08E4_CF4C_4145_8D870B9619D8",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 12, 13)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_157134D2_08E4_CF4C_4145_8D870B9619D8_camera"
  },
  {
   "media": "this.panorama_154E8D37_08E4_5934_418B_E927DD339473",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 13, 14)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_154E8D37_08E4_5934_418B_E927DD339473_camera"
  },
  {
   "media": "this.panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 14, 15)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC_camera"
  },
  {
   "media": "this.panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 15, 16)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0_camera"
  },
  {
   "media": "this.panorama_154CA396_08E5_C9F7_4195_A380F78BF132",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 16, 17)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_154CA396_08E5_C9F7_4195_A380F78BF132_camera"
  },
  {
   "media": "this.panorama_249A6590_08A4_C9CA_418B_0482F591060D",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 17, 18)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_249A6590_08A4_C9CA_418B_0482F591060D_camera"
  },
  {
   "media": "this.panorama_2F067956_08A4_3976_4193_2CE251F8CFCA",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 18, 19)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_camera"
  },
  {
   "media": "this.panorama_215FE1E1_08AC_C94A_419B_A2008A1B2FE9",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 19, 20)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_215FE1E1_08AC_C94A_419B_A2008A1B2FE9_camera"
  },
  {
   "media": "this.panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 20, 21)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003_camera"
  },
  {
   "media": "this.panorama_245C3860_08A7_C74A_419E_6FB94BD78B25",
   "end": "this.trigger('tourEnded')",
   "class": "PanoramaPlayListItem",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 21, 0)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_245C3860_08A7_C74A_419E_6FB94BD78B25_camera"
  }
 ],
 "id": "mainPlayList",
 "class": "PlayList"
},
{
 "paddingBottom": 0,
 "pressedIconWidth": 30,
 "id": "Button_E034B9BB_C1CB_F8AA_41DB_03DA5E4EDD7C",
 "pressedIconHeight": 30,
 "width": 60,
 "verticalAlign": "middle",
 "fontFamily": "Arial",
 "iconHeight": 30,
 "shadowColor": "#000000",
 "fontColor": "#FFFFFF",
 "iconURL": "skin/Button_E034B9BB_C1CB_F8AA_41DB_03DA5E4EDD7C.png",
 "class": "Button",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "borderColor": "#000000",
 "minHeight": 1,
 "paddingLeft": 0,
 "iconBeforeLabel": true,
 "height": 60,
 "backgroundOpacity": 1,
 "shadow": false,
 "borderSize": 0,
 "pressedIconURL": "skin/Button_E034B9BB_C1CB_F8AA_41DB_03DA5E4EDD7C_pressed.png",
 "paddingTop": 0,
 "minWidth": 1,
 "mode": "toggle",
 "backgroundColor": [
  "#F7931E"
 ],
 "propagateClick": false,
 "shadowSpread": 1,
 "shadowBlurRadius": 6,
 "rollOverBackgroundOpacity": 1,
 "backgroundColorRatios": [
  0
 ],
 "fontStyle": "normal",
 "borderRadius": 0,
 "backgroundColorDirection": "vertical",
 "data": {
  "name": "Button Settings Mute"
 },
 "textDecoration": "none",
 "horizontalAlign": "center",
 "paddingRight": 0,
 "gap": 5,
 "iconWidth": 30,
 "fontSize": 12,
 "cursor": "hand",
 "layout": "horizontal",
 "fontWeight": "normal",
 "rollOverBackgroundColor": [
  "#CE6700"
 ]
},
{
 "toolTipDisplayTime": 600,
 "paddingBottom": 0,
 "transitionDuration": 500,
 "id": "MainViewer",
 "toolTipOpacity": 1,
 "width": "100%",
 "toolTipFontSize": "1.11vmin",
 "playbackBarHeadShadowBlurRadius": 3,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "toolTipTextShadowBlurRadius": 3,
 "class": "ViewerArea",
 "playbackBarHeadBorderColor": "#000000",
 "playbackBarHeadBorderRadius": 0,
 "progressRight": 0,
 "playbackBarBorderRadius": 0,
 "toolTipBackgroundColor": "#F6F6F6",
 "playbackBarHeadShadowColor": "#000000",
 "paddingLeft": 0,
 "transitionMode": "blending",
 "playbackBarHeadBorderSize": 0,
 "progressOpacity": 1,
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "toolTipPaddingLeft": 6,
 "vrPointerSelectionColor": "#FF6600",
 "progressBackgroundColorRatios": [
  0
 ],
 "borderSize": 0,
 "progressBarBackgroundColorDirection": "vertical",
 "height": "100%",
 "toolTipShadowSpread": 0,
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "borderRadius": 0,
 "vrPointerSelectionTime": 2000,
 "toolTipTextShadowOpacity": 0,
 "firstTransitionDuration": 0,
 "toolTipFontFamily": "Arial",
 "playbackBarHeadShadow": true,
 "progressBottom": 0,
 "progressHeight": 10,
 "playbackBarBottom": 5,
 "progressBackgroundColorDirection": "vertical",
 "progressBorderColor": "#000000",
 "progressBackgroundOpacity": 1,
 "playbackBarHeadShadowVerticalLength": 0,
 "playbackBarOpacity": 1,
 "playbackBarLeft": 0,
 "toolTipShadowHorizontalLength": 0,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "playbackBarProgressBorderColor": "#000000",
 "paddingRight": 0,
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "toolTipFontStyle": "normal",
 "vrPointerColor": "#FFFFFF",
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "progressBarOpacity": 1,
 "playbackBarHeadHeight": 15,
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "toolTipFontColor": "#606060",
 "progressLeft": 0,
 "progressBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "toolTipPaddingRight": 6,
 "playbackBarHeadWidth": 6,
 "minHeight": 50,
 "playbackBarHeight": 10,
 "toolTipBorderSize": 1,
 "playbackBarBorderSize": 0,
 "toolTipTextShadowColor": "#000000",
 "playbackBarHeadShadowOpacity": 0.7,
 "toolTipPaddingTop": 4,
 "toolTipBorderRadius": 3,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "shadow": false,
 "toolTipBorderColor": "#767676",
 "paddingTop": 0,
 "minWidth": 100,
 "playbackBarBackgroundOpacity": 1,
 "playbackBarBackgroundColorDirection": "vertical",
 "propagateClick": false,
 "displayTooltipInTouchScreens": true,
 "playbackBarBorderColor": "#FFFFFF",
 "progressBarBorderColor": "#000000",
 "progressBorderRadius": 0,
 "toolTipShadowBlurRadius": 3,
 "playbackBarProgressBorderSize": 0,
 "playbackBarRight": 0,
 "toolTipFontWeight": "normal",
 "toolTipShadowColor": "#333333",
 "playbackBarHeadShadowHorizontalLength": 0,
 "progressBarBackgroundColorRatios": [
  0
 ],
 "playbackBarHeadOpacity": 1,
 "toolTipShadowVerticalLength": 0,
 "data": {
  "name": "Main Viewer"
 },
 "toolTipShadowOpacity": 1,
 "progressBarBorderSize": 0,
 "playbackBarProgressBorderRadius": 0,
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "toolTipPaddingBottom": 4,
 "progressBarBorderRadius": 0
},
{
 "paddingBottom": 0,
 "children": [
  "this.Button_E03499BB_C1CB_F8AA_41D3_4FE9257021E4",
  "this.Button_E03489BB_C1CB_F8AA_41B6_C870465A9D12",
  "this.Button_E034B9BB_C1CB_F8AA_41DB_03DA5E4EDD7C",
  "this.Button_E034A9BB_C1CB_F8AA_41D3_9D18C6A23D09",
  "this.Button_E034D9BB_C1CB_F8AA_41E2_B095A959D2D2"
 ],
 "id": "Container_E034C9BB_C1CB_F8AA_41DD_388A86F3EE00",
 "width": 60,
 "verticalAlign": "middle",
 "right": 23,
 "contentOpaque": false,
 "class": "Container",
 "scrollBarWidth": 10,
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "1.47%",
 "scrollBarMargin": 2,
 "height": 300,
 "scrollBarOpacity": 0.5,
 "backgroundOpacity": 1,
 "shadow": false,
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 1,
 "backgroundColor": [
  "#F7931E"
 ],
 "backgroundColorRatios": [
  0.02
 ],
 "propagateClick": false,
 "scrollBarColor": "#000000",
 "backgroundColorDirection": "vertical",
 "borderRadius": 0,
 "horizontalAlign": "center",
 "overflow": "scroll",
 "paddingRight": 0,
 "gap": 0,
 "scrollBarVisible": "rollOver",
 "layout": "vertical",
 "data": {
  "name": "-button set"
 }
},
{
 "paddingBottom": 0,
 "children": [
  "this.Image_E4797710_C1DF_4976_41CE_95115C48A1EF",
  "this.Image_E21AB22D_C1C5_4BAE_41AF_E5A5DA39C0BB"
 ],
 "id": "Container_E5FE5EE1_C1DA_F8D6_41D0_8876CEFE01DA",
 "left": "1.26%",
 "width": "2.872%",
 "verticalAlign": "top",
 "contentOpaque": false,
 "class": "Container",
 "scrollBarWidth": 10,
 "minHeight": 1,
 "paddingLeft": 0,
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "bottom": "8.06%",
 "backgroundOpacity": 0.3,
 "shadow": false,
 "borderSize": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "minWidth": 1,
 "height": "16.678%",
 "propagateClick": false,
 "scrollBarOpacity": 0.5,
 "paddingTop": 0,
 "scrollBarColor": "#000000",
 "borderRadius": 0,
 "backgroundColorDirection": "vertical",
 "data": {
  "name": "Container42159"
 },
 "horizontalAlign": "left",
 "visible": false,
 "overflow": "scroll",
 "paddingRight": 0,
 "gap": 10,
 "scrollBarVisible": "rollOver",
 "layout": "absolute"
},
{
 "paddingBottom": 0,
 "maxWidth": 512,
 "id": "Image_E4D0FE03_C1DB_5B5A_4180_91F6DB46D02D",
 "maxHeight": 512,
 "verticalAlign": "middle",
 "left": "1.56%",
 "width": "2.306%",
 "class": "Image",
 "url": "skin/Image_E4D0FE03_C1DB_5B5A_4180_91F6DB46D02D.png",
 "minHeight": 1,
 "paddingLeft": 0,
 "height": "5.046%",
 "bottom": "2.17%",
 "backgroundOpacity": 0,
 "shadow": false,
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 1,
 "propagateClick": false,
 "borderRadius": 0,
 "click": "this.setComponentVisibility(this.Container_E5FE5EE1_C1DA_F8D6_41D0_8876CEFE01DA, true, 0, null, null, false)",
 "scaleMode": "fit_inside",
 "data": {
  "name": "Image43230"
 },
 "horizontalAlign": "center",
 "paddingRight": 0
},
{
 "paddingBottom": 0,
 "id": "Button_E03499BB_C1CB_F8AA_41D3_4FE9257021E4",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "width": 60,
 "verticalAlign": "middle",
 "fontFamily": "Arial",
 "iconHeight": 30,
 "shadowColor": "#000000",
 "fontColor": "#FFFFFF",
 "iconURL": "skin/Button_E03499BB_C1CB_F8AA_41D3_4FE9257021E4.png",
 "class": "Button",
 "iconBeforeLabel": true,
 "borderColor": "#000000",
 "minHeight": 1,
 "paddingLeft": 0,
 "height": 60,
 "backgroundOpacity": 1,
 "shadow": false,
 "borderSize": 0,
 "pressedIconURL": "skin/Button_E03499BB_C1CB_F8AA_41D3_4FE9257021E4_pressed.png",
 "paddingTop": 0,
 "minWidth": 1,
 "mode": "toggle",
 "backgroundColor": [
  "#F7931E"
 ],
 "propagateClick": false,
 "shadowSpread": 1,
 "shadowBlurRadius": 6,
 "rollOverBackgroundOpacity": 1,
 "backgroundColorRatios": [
  0
 ],
 "fontStyle": "normal",
 "borderRadius": 0,
 "backgroundColorDirection": "vertical",
 "data": {
  "name": "Button settings VR"
 },
 "textDecoration": "none",
 "horizontalAlign": "center",
 "paddingRight": 0,
 "gap": 5,
 "iconWidth": 30,
 "fontSize": 12,
 "cursor": "hand",
 "layout": "horizontal",
 "fontWeight": "normal",
 "rollOverBackgroundColor": [
  "#CE6700"
 ]
},
{
 "paddingBottom": 0,
 "pressedIconWidth": 30,
 "id": "Button_E034D9BB_C1CB_F8AA_41E2_B095A959D2D2",
 "pressedIconHeight": 30,
 "width": 60,
 "verticalAlign": "middle",
 "fontFamily": "Arial",
 "iconHeight": 30,
 "shadowColor": "#000000",
 "fontColor": "#FFFFFF",
 "iconURL": "skin/Button_E034D9BB_C1CB_F8AA_41E2_B095A959D2D2.png",
 "class": "Button",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "borderColor": "#000000",
 "minHeight": 1,
 "paddingLeft": 0,
 "iconBeforeLabel": true,
 "height": 60,
 "backgroundOpacity": 1,
 "shadow": false,
 "borderSize": 0,
 "pressedIconURL": "skin/Button_E034D9BB_C1CB_F8AA_41E2_B095A959D2D2_pressed.png",
 "paddingTop": 0,
 "minWidth": 1,
 "mode": "toggle",
 "backgroundColor": [
  "#F7931E"
 ],
 "propagateClick": false,
 "shadowSpread": 1,
 "shadowBlurRadius": 6,
 "rollOverBackgroundOpacity": 1,
 "backgroundColorRatios": [
  0
 ],
 "fontStyle": "normal",
 "borderRadius": 0,
 "backgroundColorDirection": "vertical",
 "data": {
  "name": "Button Settings Fullscreen"
 },
 "textDecoration": "none",
 "horizontalAlign": "center",
 "paddingRight": 0,
 "gap": 5,
 "iconWidth": 30,
 "fontSize": 12,
 "cursor": "hand",
 "layout": "horizontal",
 "fontWeight": "normal",
 "rollOverBackgroundColor": [
  "#CE6700"
 ]
},
{
 "maps": [
  {
   "hfov": 11.4,
   "yaw": 6.97,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_0_HS_0_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -8.85
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_09533184_0764_49D4_4199_779FAE473EA3, this.camera_379685CF_099C_C957_4170_CC3322A939E1); this.mainPlayList.set('selectedIndex', 1)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_1A1A9DA9_0764_39DC_418E_F89382BE37EB",
   "pitch": -8.85,
   "yaw": 6.97,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.4,
   "distance": 100
  }
 ],
 "id": "overlay_151F4ABD_076C_5B34_4191_234CF6269752",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.35,
   "yaw": -53.75,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_0_HS_1_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -10.32
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_09506697_0764_4BF3_4194_38CAF78B4C61, this.camera_37A745D5_099C_C94B_419F_EC4973492BE2); this.mainPlayList.set('selectedIndex', 2)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_1A1B2DA9_0764_39DC_4194_843BC46E85AF",
   "pitch": -10.32,
   "yaw": -53.75,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.35,
   "distance": 100
  }
 ],
 "id": "overlay_1499B392_076C_C9CC_4199_B5C0589C8FE1",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.29,
   "yaw": 8.21,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_095003E3_0764_494C_4180_81434623695D_0_HS_0_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -11.87
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_0950A7F4_0764_4934_418C_0B6C44B38002, this.camera_37D355E6_099C_C949_4178_90AB21655992); this.mainPlayList.set('selectedIndex', 5)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_1A067DAA_0764_39DC_4179_89E405FFAB9C",
   "pitch": -11.87,
   "yaw": 8.21,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.29,
   "distance": 100
  }
 ],
 "id": "overlay_11E4FF2B_077B_FADC_4161_53D6D7E1DEBB",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.45,
   "yaw": 173.51,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_095003E3_0764_494C_4180_81434623695D_0_HS_1_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -7
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_095E3BE1_0764_594F_4161_2B6E77D284DB, this.camera_37E3C5EB_099C_C95F_419E_DB506E164A71); this.mainPlayList.set('selectedIndex', 3)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_242F7EA7_08BC_3BD5_4196_7D7ADF596828",
   "pitch": -7,
   "yaw": 173.51,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.45,
   "distance": 100
  }
 ],
 "id": "overlay_107DD87C_077C_4734_4153_0D03203C32D6",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 4.08,
   "yaw": -92.58,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_249A6590_08A4_C9CA_418B_0482F591060D_1_HS_0_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -1.23
  }
 ],
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 16)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_3BEA0F65_08A4_794A_4183_3629395D8112",
   "pitch": -1.23,
   "yaw": -92.58,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4.08,
   "distance": 100
  }
 ],
 "id": "overlay_216B98A5_08AC_47CA_419B_9B631DBF5A53",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Door 01"
 }
},
{
 "maps": [
  {
   "hfov": 11.02,
   "yaw": -90.75,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_249A6590_08A4_C9CA_418B_0482F591060D_1_HS_1_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -17.13
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_2F067956_08A4_3976_4193_2CE251F8CFCA, this.camera_35289543_099C_C94E_419F_F58C9908BD2E); this.mainPlayList.set('selectedIndex', 18)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_3BEAEF65_08A4_794A_4193_736010206115",
   "pitch": -17.13,
   "yaw": -90.75,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.02,
   "distance": 100
  }
 ],
 "id": "overlay_2255582F_08AC_C6D6_4159_2C5304A7AF1A",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 4.08,
   "yaw": 25.86,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_249A6590_08A4_C9CA_418B_0482F591060D_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 1.04
  }
 ],
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 21)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_32F91371_096D_C94A_4193_DA6CF62AFC86",
   "pitch": 1.04,
   "yaw": 25.86,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4.08,
   "distance": 100
  }
 ],
 "id": "overlay_398F2F72_096C_7949_419D_84ACA071B919",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Door 01"
 }
},
{
 "maps": [
  {
   "hfov": 4.08,
   "yaw": 150.95,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_1_HS_0_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 0.26
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_215FE1E1_08AC_C94A_419B_A2008A1B2FE9, this.camera_35FD7503_099C_CECF_4187_DE2985F6B600); this.mainPlayList.set('selectedIndex', 19)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_24D71EA9_08BC_3BDD_4183_4B1FB0740528",
   "pitch": 0.26,
   "yaw": 150.95,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4.08,
   "distance": 100
  }
 ],
 "id": "overlay_2BE1D70B_08BC_4ADE_4140_9D225E5153B3",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Door 01"
 }
},
{
 "maps": [
  {
   "hfov": 4.08,
   "yaw": -68.96,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_1_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 1.55
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67, this.camera_350EF519_099C_CEFB_4136_AD9490D2D3C8); this.mainPlayList.set('selectedIndex', 9)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_24D6CEA9_08BC_3BDD_4193_17AC412CAF28",
   "pitch": 1.55,
   "yaw": -68.96,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4.08,
   "distance": 100
  }
 ],
 "id": "overlay_2D61D3BA_08BC_493E_419D_F431B5053376",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Door 01"
 }
},
{
 "maps": [
  {
   "hfov": 4.08,
   "yaw": -154.75,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_1_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -0.36
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_2F067956_08A4_3976_4193_2CE251F8CFCA, this.camera_35DC14D3_099C_CF4F_41A0_E10A88530D3C); this.mainPlayList.set('selectedIndex', 18)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_24D66EA9_08BC_3BDD_4174_BAA2D049020A",
   "pitch": -0.36,
   "yaw": -154.75,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4.08,
   "distance": 100
  }
 ],
 "id": "overlay_2DEC5E33_08BC_5ACE_4180_91EB73CA5FD5",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Door 01"
 }
},
{
 "maps": [
  {
   "hfov": 4.08,
   "yaw": -168.64,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_1_HS_3_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -0.53
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003, this.camera_35ECD4E9_099C_CF5B_4154_5945D25EDE6C); this.mainPlayList.set('selectedIndex', 20)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_24D62EA9_08BC_3BDD_41A0_435251835F23",
   "pitch": -0.53,
   "yaw": -168.64,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4.08,
   "distance": 100
  }
 ],
 "id": "overlay_2BE0320B_08BD_CADE_41A0_3C4FE381197D",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Door 01"
 }
},
{
 "maps": [
  {
   "hfov": 11.34,
   "yaw": -6.25,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_0_HS_4_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -10.53
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0, this.camera_351EA52E_099C_CED9_4199_FB912342AED7); this.mainPlayList.set('selectedIndex', 15)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_3BE9DF65_08A4_794A_4197_65DD0BB702B3",
   "pitch": -10.53,
   "yaw": -6.25,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.34,
   "distance": 100
  }
 ],
 "id": "overlay_2DDCA77F_08A4_4936_4199_9A09FDF7568E",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.47,
   "yaw": -3.92,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_0_HS_5_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -5.77
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC, this.camera_35D2C4BD_099C_CF3B_41A0_8F99F72DB3B6); this.mainPlayList.set('selectedIndex', 14)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_3BE99F65_08A4_794A_4196_3246C656CD1D",
   "pitch": -5.77,
   "yaw": -3.92,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.47,
   "distance": 100
  }
 ],
 "id": "overlay_2E60835A_08A4_C97E_4184_57D256A1C80E",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.48,
   "yaw": 177.18,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_0_HS_6_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -5.53
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_09509C0E_0764_3ED4_4191_29013B1A1609, this.camera_35C254A8_099C_CFD9_415C_CE9FD48D4F78); this.mainPlayList.set('selectedIndex', 6)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_3C77D8FA_0964_473E_4192_FBD509023EDA",
   "pitch": -5.53,
   "yaw": 177.18,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.48,
   "distance": 100
  }
 ],
 "id": "overlay_3A880F75_0964_794A_4162_406146ECB067",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 4.02,
   "yaw": 167.74,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67_0_HS_0_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -9.91
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_154CA396_08E5_C9F7_4195_A380F78BF132, this.camera_37B145DB_099C_C97F_4180_0DC93B56228A); this.mainPlayList.set('selectedIndex', 16)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_22D5B33A_08BC_493E_419B_F3D8FB6CF542",
   "pitch": -9.91,
   "yaw": 167.74,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4.02,
   "distance": 100
  }
 ],
 "id": "overlay_2D16ECA2_08BD_DFCE_4186_D5669D6F96BA",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Door 01"
 }
},
{
 "maps": [
  {
   "hfov": 4,
   "yaw": -133.04,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67_0_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -11.82
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_2F067956_08A4_3976_4193_2CE251F8CFCA, this.camera_37C1E5E0_099C_C949_4185_F0ABF17DB52E); this.mainPlayList.set('selectedIndex', 18)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_22D5233A_08BC_493E_419E_C5A6223E5E47",
   "pitch": -11.82,
   "yaw": -133.04,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4,
   "distance": 100
  }
 ],
 "id": "overlay_2D193C15_08BC_7ECA_4191_F67B94014F59",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Door 01"
 }
},
{
 "maps": [
  {
   "hfov": 10.97,
   "yaw": -176.17,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC_1_HS_0_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -17.97
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF, this.camera_342AC404_099C_CEC9_415A_8F0727DE6238); this.mainPlayList.set('selectedIndex', 10)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_24D53EA8_08BC_3BDB_4167_F7C3668130C2",
   "pitch": -17.97,
   "yaw": -176.17,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 10.97,
   "distance": 100
  }
 ],
 "id": "overlay_2A36F56D_089C_495A_419E_DE18E7E67065",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.41,
   "yaw": 4.9,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC_1_HS_1_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -8.3
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0, this.camera_343E340E_099C_CED9_4193_BE7D0237BDB4); this.mainPlayList.set('selectedIndex', 15)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_24D4BEA9_08BC_3BDD_4198_D3ABFEA0838D",
   "pitch": -8.3,
   "yaw": 4.9,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.41,
   "distance": 100
  }
 ],
 "id": "overlay_2A1361C5_08A4_494A_417E_4CBD3C60D58F",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.51,
   "yaw": 2.49,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC_1_HS_2_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -3.43
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_154CA396_08E5_C9F7_4195_A380F78BF132, this.camera_34317409_099C_CEDB_419B_8A9649D2B88D); this.mainPlayList.set('selectedIndex', 16)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_24D47EA9_08BC_3BDD_417E_C20138637A0F",
   "pitch": -3.43,
   "yaw": 2.49,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.51,
   "distance": 100
  }
 ],
 "id": "overlay_2C5CD4B9_08A4_CF3A_4195_5B297F47E845",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 4.08,
   "yaw": 0.16,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A_0_HS_0_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 1.55
  }
 ],
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 6)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_1A01DDAB_0764_39DC_4198_34111398BECF",
   "pitch": 1.55,
   "yaw": 0.16,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4.08,
   "distance": 100
  }
 ],
 "id": "overlay_10BAE921_0764_46CC_4188_AC63C1AC3FD4",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Door 01"
 }
},
{
 "maps": [
  {
   "hfov": 11.24,
   "yaw": 4.12,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A_0_HS_1_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -12.86
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_087EA2BE_0764_4B34_410A_869B481F27A0, this.camera_3685F56D_099C_C95B_418B_09D868789A9B); this.mainPlayList.set('selectedIndex', 7)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_1A019DAB_0764_39DC_419A_B821C1A8B7F7",
   "pitch": -12.86,
   "yaw": 4.12,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.24,
   "distance": 100
  }
 ],
 "id": "overlay_1E786E94_0764_DBF5_417F_AEA97C809B5C",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.25,
   "yaw": -102.09,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_0_HS_0_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -12.66
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_09533184_0764_49D4_4199_779FAE473EA3, this.camera_35B0048D_099C_CFDB_4181_BDD49AF26183); this.mainPlayList.set('selectedIndex', 1)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_1A05EDAA_0764_39DC_419B_AF01EEDCBA5E",
   "pitch": -12.66,
   "yaw": -102.09,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.25,
   "distance": 100
  }
 ],
 "id": "overlay_149C4836_076C_C734_418A_F1BD56735C5E",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.25,
   "yaw": -32.28,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_0_HS_1_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -12.66
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_09A20795_0764_49F4_4181_1C753BA2B68F, this.camera_35A6E477_099C_CF37_4183_7B6C459E51E7); this.mainPlayList.set('selectedIndex', 0)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_1A05BDAA_0764_39DC_4190_A4310D3883EF",
   "pitch": -12.66,
   "yaw": -32.28,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.25,
   "distance": 100
  }
 ],
 "id": "overlay_13C5B490_076C_4FCD_4199_B70D9ADA2EF8",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.29,
   "yaw": 101.87,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154EA124_08E4_C6CB_418F_77BCF47DA002_1_HS_0_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -11.73
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF, this.camera_356BB561_099C_C94A_419A_BF580EB8BFA8); this.mainPlayList.set('selectedIndex', 10)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_24D3CEA8_08BC_3BDB_417A_839933C5C264",
   "pitch": -11.73,
   "yaw": 101.87,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.29,
   "distance": 100
  }
 ],
 "id": "overlay_171B5725_089C_CAD5_4175_82779E67A5A6",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.24,
   "yaw": -5.1,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154EA124_08E4_C6CB_418F_77BCF47DA002_1_HS_1_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -12.88
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_157134D2_08E4_CF4C_4145_8D870B9619D8, this.camera_35752567_099C_C957_419A_DD71E8A4F78D); this.mainPlayList.set('selectedIndex', 12)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_24D35EA8_08BC_3BDB_417C_34519E5E1060",
   "pitch": -12.88,
   "yaw": -5.1,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.24,
   "distance": 100
  }
 ],
 "id": "overlay_2A593CB0_089C_3FCB_4190_BA322DFB6F50",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.03,
   "yaw": -96.46,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154EA124_08E4_C6CB_418F_77BCF47DA002_1_HS_2_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -16.93
  }
 ],
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 13)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_24D30EA8_08BC_3BDB_4172_26EBC200AF65",
   "pitch": -16.93,
   "yaw": -96.46,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.03,
   "distance": 100
  }
 ],
 "id": "overlay_29C6293B_089F_D93E_419D_FA99759383FC",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.34,
   "yaw": -102.09,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0_HS_0_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -10.4
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_09506697_0764_4BF3_4194_38CAF78B4C61, this.camera_36FE2598_099C_C9F9_417B_1DD0DB767EA8); this.mainPlayList.set('selectedIndex', 2)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_1A04DDA9_0764_39DC_4109_893DE5314C30",
   "pitch": -10.4,
   "yaw": -102.09,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.34,
   "distance": 100
  }
 ],
 "id": "overlay_14D9AF3E_076C_5934_4188_CA8CF1AD5D03",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.13,
   "yaw": -164.44,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0_HS_1_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -15.27
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_09A20795_0764_49F4_4181_1C753BA2B68F, this.camera_36DC658E_099C_C9D9_4153_168E86715951); this.mainPlayList.set('selectedIndex', 0)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_1A048DAA_0764_39DC_4196_93AB05382816",
   "pitch": -15.27,
   "yaw": -164.44,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.13,
   "distance": 100
  }
 ],
 "id": "overlay_136DBAD0_076D_FB4D_419B_2F06FC86D6A0",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.35,
   "yaw": 3.28,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0_HS_2_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -10.31
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_095E3BE1_0764_594F_4161_2B6E77D284DB, this.camera_36ECE593_099C_C9CF_418C_0C563B5292DE); this.mainPlayList.set('selectedIndex', 3)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_1A044DAA_0764_39DC_4196_4EED0B13B562",
   "pitch": -10.31,
   "yaw": 3.28,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.35,
   "distance": 100
  }
 ],
 "id": "overlay_149E36CF_076C_4B54_415F_6E49D77721EC",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 4.08,
   "yaw": -2.89,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF_0_HS_0_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -0.32
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_095E3BE1_0764_594F_4161_2B6E77D284DB, this.camera_361EA5A3_099C_C9CF_4198_29DE2DDD3ED8); this.mainPlayList.set('selectedIndex', 3)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4ECF23E2_0964_C949_4198_1EA8AC80BC48",
   "pitch": -0.32,
   "yaw": -2.89,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4.08,
   "distance": 100
  }
 ],
 "id": "overlay_16535896_08E4_47F7_4185_85060E4122AC",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Door 01"
 }
},
{
 "maps": [
  {
   "hfov": 11.18,
   "yaw": -79.3,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF_1_HS_1_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -14.16
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_154EA124_08E4_C6CB_418F_77BCF47DA002, this.camera_3628B5A9_099C_C9DB_4189_4EA0E50B116D); this.mainPlayList.set('selectedIndex', 11)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_24D07EA7_08BC_3BD5_4180_9A1D009C23C8",
   "pitch": -14.16,
   "yaw": -79.3,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.18,
   "distance": 100
  }
 ],
 "id": "overlay_16C9871C_08E4_4AFB_417D_3FC2FDA5A65E",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.24,
   "yaw": 80.26,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF_1_HS_2_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -12.98
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC, this.camera_360EC59E_099C_C9F9_4199_E383DE704F62); this.mainPlayList.set('selectedIndex', 14)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_24D02EA8_08BC_3BDB_419A_6F5AFE2CB34C",
   "pitch": -12.98,
   "yaw": 80.26,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.24,
   "distance": 100
  }
 ],
 "id": "overlay_29535B78_089B_D93B_4192_78133FF7FA70",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.19,
   "yaw": 35.52,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_157134D2_08E4_CF4C_4145_8D870B9619D8_1_HS_0_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -13.98
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_154E8D37_08E4_5934_418B_E927DD339473, this.camera_36970572_099C_C949_415A_862AF5B4BA87); this.mainPlayList.set('selectedIndex', 13)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_24D2AEA8_08BC_3BDB_4178_8054AEAED8F2",
   "pitch": -13.98,
   "yaw": 35.52,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.19,
   "distance": 100
  }
 ],
 "id": "overlay_2941E690_089C_4BCB_4177_15B33ECA3372",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.32,
   "yaw": -43.15,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_157134D2_08E4_CF4C_4145_8D870B9619D8_1_HS_1_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -11.03
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_154EA124_08E4_C6CB_418F_77BCF47DA002, this.camera_36A78578_099C_C939_418B_17D9618D9C9B); this.mainPlayList.set('selectedIndex', 11)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_24D24EA8_08BC_3BDB_4194_BD3A1B835693",
   "pitch": -11.03,
   "yaw": -43.15,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.32,
   "distance": 100
  }
 ],
 "id": "overlay_29169A3D_089C_7B35_418D_A5A112B041FD",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.32,
   "yaw": 8.51,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_0950A7F4_0764_4934_418C_0B6C44B38002_0_HS_0_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -11.09
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_09509C0E_0764_3ED4_4191_29013B1A1609, this.camera_3476C42A_099C_CEDE_4166_79C4445FAAF4); this.mainPlayList.set('selectedIndex', 6)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_1A07DDAA_0764_39DC_4156_2C2C6A0A3E21",
   "pitch": -11.09,
   "yaw": 8.51,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.32,
   "distance": 100
  }
 ],
 "id": "overlay_11A2B17F_077C_4934_418C_5652F60EA330",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.25,
   "yaw": 170.38,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_0950A7F4_0764_4934_418C_0B6C44B38002_0_HS_1_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -12.66
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_095003E3_0764_494C_4180_81434623695D, this.camera_35830430_099C_CEC9_4191_016E903051D1); this.mainPlayList.set('selectedIndex', 4)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_1A078DAA_0764_39DC_4156_FBDB5266F818",
   "pitch": -12.66,
   "yaw": 170.38,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.25,
   "distance": 100
  }
 ],
 "id": "overlay_1010A68C_077C_4BD4_4173_2AB1E5A09A22",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 4.08,
   "yaw": -168.99,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003_0_HS_0_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -0.18
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_154CA396_08E5_C9F7_4195_A380F78BF132, this.camera_367525C4_099C_C949_41A0_A65170E93A4C); this.mainPlayList.set('selectedIndex', 16)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_32FF3373_096D_C94F_4190_C2CF5E062D1B",
   "pitch": -0.18,
   "yaw": -168.99,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4.08,
   "distance": 100
  }
 ],
 "id": "overlay_2485702D_08A4_46DA_4186_69B15D779281",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Door 01"
 }
},
{
 "maps": [
  {
   "hfov": 11.53,
   "yaw": -30.32,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003_1_HS_1_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -1.5
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_245C3860_08A7_C74A_419E_6FB94BD78B25, this.camera_378555C9_099C_C95B_4193_ADD274145503); this.mainPlayList.set('selectedIndex', 21)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_3DE1FED7_089C_5B76_4190_2F918C25FA8C",
   "pitch": -1.5,
   "yaw": -30.32,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.53,
   "distance": 100
  }
 ],
 "id": "overlay_26FDDEB4_08A4_3BCA_4195_86D9C10F7EEA",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 4.07,
   "yaw": 8.1,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 3.77
  }
 ],
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 17)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4EC673E5_0964_C94B_417C_F1F3A978E189",
   "pitch": 3.77,
   "yaw": 8.1,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4.07,
   "distance": 100
  }
 ],
 "id": "overlay_3946EDF4_096C_D949_4184_A19E9AAED77D",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Door 01"
 }
},
{
 "paddingBottom": 0,
 "pressedIconWidth": 30,
 "id": "Button_E03489BB_C1CB_F8AA_41B6_C870465A9D12",
 "pressedIconHeight": 30,
 "width": 60,
 "verticalAlign": "middle",
 "fontFamily": "Arial",
 "iconHeight": 30,
 "shadowColor": "#000000",
 "rollOverIconHeight": 30,
 "rollOverIconWidth": 30,
 "fontColor": "#FFFFFF",
 "iconURL": "skin/Button_E03489BB_C1CB_F8AA_41B6_C870465A9D12.png",
 "class": "Button",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "borderColor": "#000000",
 "minHeight": 1,
 "paddingLeft": 0,
 "iconBeforeLabel": true,
 "height": 60,
 "backgroundOpacity": 1,
 "shadow": false,
 "borderSize": 0,
 "pressedIconURL": "skin/Button_E03489BB_C1CB_F8AA_41B6_C870465A9D12_pressed.png",
 "paddingTop": 0,
 "minWidth": 1,
 "mode": "toggle",
 "backgroundColor": [
  "#F7931E"
 ],
 "propagateClick": false,
 "shadowSpread": 1,
 "shadowBlurRadius": 6,
 "rollOverBackgroundOpacity": 1,
 "backgroundColorRatios": [
  0
 ],
 "fontStyle": "normal",
 "borderRadius": 0,
 "backgroundColorDirection": "vertical",
 "data": {
  "name": "Button Settings Gyro"
 },
 "textDecoration": "none",
 "horizontalAlign": "center",
 "paddingRight": 0,
 "gap": 5,
 "iconWidth": 30,
 "fontSize": 12,
 "cursor": "hand",
 "layout": "horizontal",
 "fontWeight": "normal",
 "rollOverBackgroundColor": [
  "#CE6700"
 ]
},
{
 "paddingBottom": 0,
 "pressedIconWidth": 30,
 "id": "Button_E034A9BB_C1CB_F8AA_41D3_9D18C6A23D09",
 "pressedIconHeight": 30,
 "width": 60,
 "verticalAlign": "middle",
 "fontFamily": "Arial",
 "iconHeight": 30,
 "shadowColor": "#000000",
 "rollOverIconHeight": 30,
 "rollOverIconWidth": 30,
 "fontColor": "#FFFFFF",
 "iconURL": "skin/Button_E034A9BB_C1CB_F8AA_41D3_9D18C6A23D09.png",
 "class": "Button",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "borderColor": "#000000",
 "minHeight": 1,
 "paddingLeft": 0,
 "iconBeforeLabel": true,
 "height": 60,
 "backgroundOpacity": 1,
 "shadow": false,
 "borderSize": 0,
 "pressedIconURL": "skin/Button_E034A9BB_C1CB_F8AA_41D3_9D18C6A23D09_pressed.png",
 "paddingTop": 0,
 "minWidth": 1,
 "mode": "toggle",
 "backgroundColor": [
  "#F7931E"
 ],
 "propagateClick": false,
 "shadowSpread": 1,
 "shadowBlurRadius": 6,
 "rollOverBackgroundOpacity": 1,
 "backgroundColorRatios": [
  0
 ],
 "fontStyle": "normal",
 "borderRadius": 0,
 "backgroundColorDirection": "vertical",
 "data": {
  "name": "Button Settings HS"
 },
 "textDecoration": "none",
 "horizontalAlign": "center",
 "paddingRight": 0,
 "gap": 5,
 "iconWidth": 30,
 "fontSize": 12,
 "cursor": "hand",
 "layout": "horizontal",
 "fontWeight": "normal",
 "rollOverBackgroundColor": [
  "#CE6700"
 ]
},
{
 "maps": [
  {
   "hfov": 11.11,
   "yaw": -172.43,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_0_HS_0_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -15.61
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_09533184_0764_49D4_4199_779FAE473EA3, this.camera_35490556_099C_C976_4190_8061C97A4B84); this.mainPlayList.set('selectedIndex', 1)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_1A055DAA_0764_39DC_418F_63C84F2CD1B3",
   "pitch": -15.61,
   "yaw": -172.43,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.11,
   "distance": 100
  }
 ],
 "id": "overlay_120524AD_0764_4FD4_4177_11F6DB556B90",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.41,
   "yaw": -171.95,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_0_HS_1_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -8.4
  }
 ],
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 0)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_1A051DAA_0764_39DC_4189_E49B80EC0F7A",
   "pitch": -8.4,
   "yaw": -171.95,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.41,
   "distance": 100
  }
 ],
 "id": "overlay_1114E53A_0764_493D_4171_50D83428A60D",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.35,
   "yaw": -7.58,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_0_HS_2_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -10.33
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_095003E3_0764_494C_4180_81434623695D, this.camera_355B555B_099C_C97E_4180_0290A91ACE6C); this.mainPlayList.set('selectedIndex', 4)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_1A06DDAA_0764_39DC_4187_D8D16EBB2140",
   "pitch": -10.33,
   "yaw": -7.58,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.35,
   "distance": 100
  }
 ],
 "id": "overlay_1295AA85_0764_7BD4_4190_6287CEE889E1",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 4.08,
   "yaw": -88.78,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_0_HS_3_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 2.41
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF, this.camera_35395551_099C_C94B_419A_593BD07FD623); this.mainPlayList.set('selectedIndex', 10)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4EF363E1_0964_C94B_4192_D1A5BA30099A",
   "pitch": 2.41,
   "yaw": -88.78,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4.08,
   "distance": 100
  }
 ],
 "id": "overlay_1D2EC79D_0764_C9F7_4191_A08C5A6C9517",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Door 01"
 }
},
{
 "maps": [
  {
   "hfov": 11.17,
   "yaw": -40.89,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154E8D37_08E4_5934_418B_E927DD339473_1_HS_0_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -14.5
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_157134D2_08E4_CF4C_4145_8D870B9619D8, this.camera_358EB44D_099C_CF5B_4176_387719CD43D2); this.mainPlayList.set('selectedIndex', 12)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_24D5EEA8_08BC_3BDB_4181_7F8B66535007",
   "pitch": -14.5,
   "yaw": -40.89,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.17,
   "distance": 100
  }
 ],
 "id": "overlay_29690C47_089C_5F56_4194_6093B112ABE4",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.25,
   "yaw": 34.19,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154E8D37_08E4_5934_418B_E927DD339473_1_HS_1_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -12.76
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_157134D2_08E4_CF4C_4145_8D870B9619D8, this.camera_359A6462_099C_CF49_418D_FA7C23FD0E36); this.mainPlayList.set('selectedIndex', 12)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_24D59EA8_08BC_3BDB_4172_1EB1C2D78F34",
   "pitch": -12.76,
   "yaw": 34.19,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.25,
   "distance": 100
  }
 ],
 "id": "overlay_2A98443E_089C_CF36_4193_0CD8A895B39C",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.41,
   "yaw": -0.21,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_087EA2BE_0764_4B34_410A_869B481F27A0_0_HS_0_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -8.24
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A, this.camera_364AE5B3_099C_C9CF_4198_E03D2B9FC55C); this.mainPlayList.set('selectedIndex', 8)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_1A009DAA_0764_39DC_4192_231FA04C3EF0",
   "pitch": -8.24,
   "yaw": -0.21,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.41,
   "distance": 100
  }
 ],
 "id": "overlay_10E61926_077C_C6D4_4199_F9039AAC25A1",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 5.97,
   "yaw": 167.05,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_087EA2BE_0764_4B34_410A_869B481F27A0_0_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 5.04
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_09509C0E_0764_3ED4_4191_29013B1A1609, this.camera_363895AE_099C_C9D9_41A0_6CBE6BFA086E); this.mainPlayList.set('selectedIndex', 6)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_24D1AEA7_08BC_3BD5_4150_44EF3EF1711A",
   "pitch": 5.04,
   "yaw": 167.05,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 5.97,
   "distance": 100
  }
 ],
 "id": "overlay_108CA2AD_077B_CBD4_419D_74FA4B33524C",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Door 01"
 }
},
{
 "maps": [
  {
   "hfov": 4.08,
   "yaw": -92.93,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_1_HS_0_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -0.19
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_154CA396_08E5_C9F7_4195_A380F78BF132, this.camera_346B5425_099C_CECA_419C_131611584E7B); this.mainPlayList.set('selectedIndex', 16)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_3BEB5F65_08A4_794A_417A_9DB268AC779E",
   "pitch": -0.19,
   "yaw": -92.93,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4.08,
   "distance": 100
  }
 ],
 "id": "overlay_2191F852_08AF_C74E_4199_284F3BB28998",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Door 01"
 }
},
{
 "maps": [
  {
   "hfov": 10.88,
   "yaw": 93.08,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_1_HS_1_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -19.38
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_249A6590_08A4_C9CA_418B_0482F591060D, this.camera_345DD41F_099C_CEF6_4184_3094F1F3B620); this.mainPlayList.set('selectedIndex', 17)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_3BEB2F65_08A4_794A_4192_2C84D2C71FF4",
   "pitch": -19.38,
   "yaw": 93.08,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 10.88,
   "distance": 100
  }
 ],
 "id": "overlay_21B18794_08AC_49CA_416F_8AA121CBAA95",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 4.08,
   "yaw": 157.49,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_1_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -2.96
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67, this.camera_3451F41A_099C_CEF9_419A_CF1F7DC22607); this.mainPlayList.set('selectedIndex', 9)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_3BEB9F65_08A4_794A_4170_BBC729932EF3",
   "pitch": -2.96,
   "yaw": 157.49,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4.08,
   "distance": 100
  }
 ],
 "id": "overlay_21BBABB5_08AD_D9CA_417C_89F07E5613DF",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Door 01"
 }
},
{
 "maps": [
  {
   "hfov": 4.08,
   "yaw": 48.01,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_0_HS_3_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 1.59
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_245C3860_08A7_C74A_419E_6FB94BD78B25, this.camera_344B2414_099C_CEC9_4195_84394FD45049); this.mainPlayList.set('selectedIndex', 21)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_32F85373_096D_C94F_4192_BC1CDD53C575",
   "pitch": 1.59,
   "yaw": 48.01,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4.08,
   "distance": 100
  }
 ],
 "id": "overlay_39C61E7F_096C_3B37_417E_837E90EFD274",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Door 01"
 }
},
{
 "maps": [
  {
   "hfov": 10.93,
   "yaw": 166.4,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0_1_HS_0_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -18.55
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC, this.camera_3408F3F3_099C_C94F_4177_49C6DBF8274E); this.mainPlayList.set('selectedIndex', 14)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_24D41EA9_08BC_3BDD_418B_5524E3D781C7",
   "pitch": -18.55,
   "yaw": 166.4,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 10.93,
   "distance": 100
  }
 ],
 "id": "overlay_2B6E8004_08A4_46CA_419B_82686F0E58E5",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.52,
   "yaw": 1.73,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0_1_HS_1_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -2.56
  }
 ],
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 6)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_24D7CEA9_08BC_3BDD_4181_ACFBBB98C262",
   "pitch": -2.56,
   "yaw": 1.73,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.52,
   "distance": 100
  }
 ],
 "id": "overlay_2B881C92_08A4_5FCF_4196_8A9C925B0C1F",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 11.29,
   "yaw": 8.72,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0_1_HS_2_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -11.77
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_154CA396_08E5_C9F7_4195_A380F78BF132, this.camera_3416A3F9_099C_C93B_4198_EDBD5CE3BE45); this.mainPlayList.set('selectedIndex', 16)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_24D76EA9_08BC_3BDD_419F_1BB3E65F18BD",
   "pitch": -11.77,
   "yaw": 8.72,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.29,
   "distance": 100
  }
 ],
 "id": "overlay_2BB2326C_08A4_CB5B_419C_339645E5CCC0",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 4.07,
   "yaw": -85.92,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_245C3860_08A7_C74A_419E_6FB94BD78B25_0_HS_0_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 3.52
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_2F067956_08A4_3976_4193_2CE251F8CFCA, this.camera_3664D5BE_099C_C939_416C_B47FB27ED0CE); this.mainPlayList.set('selectedIndex', 18)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_32FE1374_096D_C949_4189_4152ECE35A2A",
   "pitch": 3.52,
   "yaw": -85.92,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4.07,
   "distance": 100
  }
 ],
 "id": "overlay_258250D1_08A4_474A_4198_16B4AAE301C1",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Door 01"
 }
},
{
 "maps": [
  {
   "hfov": 11.5,
   "yaw": -2.53,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_245C3860_08A7_C74A_419E_6FB94BD78B25_1_HS_1_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -4.63
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003, this.camera_365A95B9_099C_C93B_4191_7DE24B233B7E); this.mainPlayList.set('selectedIndex', 20)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_3DE2CED8_089C_5B7A_4195_7F05D82A6CDE",
   "pitch": -4.63,
   "yaw": -2.53,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.5,
   "distance": 100
  }
 ],
 "id": "overlay_258411FE_08A4_C936_4182_BDD49EC84689",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 4.08,
   "yaw": -19.4,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_245C3860_08A7_C74A_419E_6FB94BD78B25_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 1.8
  }
 ],
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 16)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4EC153E5_0964_C94B_4195_4073DD4D825C",
   "pitch": 1.8,
   "yaw": -19.4,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4.08,
   "distance": 100
  }
 ],
 "id": "overlay_39AD3C98_096C_3FFA_4190_3AF3F6535522",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Door 01"
 }
},
{
 "maps": [
  {
   "hfov": 5.47,
   "yaw": -171.07,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_215FE1E1_08AC_C94A_419B_A2008A1B2FE9_1_HS_0_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 1.73
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_154CA396_08E5_C9F7_4195_A380F78BF132, this.camera_341DF3FE_099C_C939_4187_4AC11080E1A0); this.mainPlayList.set('selectedIndex', 16)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_3BE44F65_08A4_794A_4180_B25F8018FE2E",
   "pitch": 1.73,
   "yaw": -171.07,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 5.47,
   "distance": 100
  }
 ],
 "id": "overlay_22A77009_08AB_C6DA_4183_1A64DB562BE7",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Door 01"
 }
},
{
 "maps": [
  {
   "hfov": 11.25,
   "yaw": 171.6,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09509C0E_0764_3ED4_4191_29013B1A1609_0_HS_0_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -12.66
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_0950A7F4_0764_4934_418C_0B6C44B38002, this.camera_36C25583_099C_C9CF_4173_F38109F8F1AD); this.mainPlayList.set('selectedIndex', 5)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_3BF19F63_08A4_794E_4181_0D2C956E8D08",
   "pitch": -12.66,
   "yaw": 171.6,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.25,
   "distance": 100
  }
 ],
 "id": "overlay_104EB2FC_077F_CB34_417A_72FCCC6E1B46",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "maps": [
  {
   "hfov": 4.08,
   "yaw": -17.81,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09509C0E_0764_3ED4_4191_29013B1A1609_0_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": 2.17
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_087EA2BE_0764_4B34_410A_869B481F27A0, this.camera_36B0757D_099C_C93B_417B_02023D5DCF1F); this.mainPlayList.set('selectedIndex', 7)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_1A00EDAA_0764_39DC_4186_CA49AB48BF61",
   "pitch": 2.17,
   "yaw": -17.81,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4.08,
   "distance": 100
  }
 ],
 "id": "overlay_1022FFAF_077D_D9D4_417E_5DB5023EFE42",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Door 01"
 }
},
{
 "maps": [
  {
   "hfov": 11.5,
   "yaw": 3.29,
   "class": "HotspotPanoramaOverlayMap",
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_09509C0E_0764_3ED4_4191_29013B1A1609_0_HS_2_0_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ]
   },
   "pitch": -4.36
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_154CA396_08E5_C9F7_4195_A380F78BF132, this.camera_36D23589_099C_C9DB_4181_E59EC779ACDC); this.mainPlayList.set('selectedIndex', 16)",
   "mapColor": "#FF0000",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_242E4EA7_08BC_3BD5_415D_7330869D5348",
   "pitch": -4.36,
   "yaw": 3.29,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.5,
   "distance": 100
  }
 ],
 "id": "overlay_1C43771F_0764_4AF3_4115_8DF7835498E8",
 "class": "HotspotPanoramaOverlay",
 "data": {
  "label": "Circle Point 02c"
 }
},
{
 "paddingBottom": 0,
 "maxWidth": 512,
 "id": "Image_E4797710_C1DF_4976_41CE_95115C48A1EF",
 "maxHeight": 512,
 "verticalAlign": "middle",
 "right": "9.02%",
 "width": "78.788%",
 "class": "Image",
 "url": "skin/Image_E4797710_C1DF_4976_41CE_95115C48A1EF.png",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "4.6%",
 "height": "20.504%",
 "backgroundOpacity": 0,
 "shadow": false,
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 1,
 "propagateClick": false,
 "click": "this.openLink('https://maps.app.goo.gl/oF6Kckj1YEuw1p5J6', '_blank')",
 "borderRadius": 0,
 "scaleMode": "fit_inside",
 "data": {
  "name": "Image43050"
 },
 "horizontalAlign": "center",
 "paddingRight": 0,
 "cursor": "hand"
},
{
 "paddingBottom": 0,
 "maxWidth": 512,
 "id": "Image_E21AB22D_C1C5_4BAE_41AF_E5A5DA39C0BB",
 "maxHeight": 512,
 "verticalAlign": "middle",
 "left": "0%",
 "width": "100%",
 "class": "Image",
 "url": "skin/Image_E21AB22D_C1C5_4BAE_41AF_E5A5DA39C0BB.png",
 "minHeight": 1,
 "paddingLeft": 0,
 "top": "32.73%",
 "height": "19.065%",
 "backgroundOpacity": 0,
 "shadow": false,
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 1,
 "propagateClick": false,
 "click": "this.openLink('https://mella-cs.com/', '_blank')",
 "borderRadius": 0,
 "scaleMode": "fit_inside",
 "data": {
  "name": "Image43276"
 },
 "horizontalAlign": "center",
 "paddingRight": 0,
 "cursor": "hand"
},
{
 "levels": [
  {
   "url": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_0_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_1A1A9DA9_0764_39DC_418E_F89382BE37EB",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_09A20795_0764_49F4_4181_1C753BA2B68F_0_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_1A1B2DA9_0764_39DC_4194_843BC46E85AF",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_095003E3_0764_494C_4180_81434623695D_0_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_1A067DAA_0764_39DC_4179_89E405FFAB9C",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_095003E3_0764_494C_4180_81434623695D_0_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_242F7EA7_08BC_3BD5_4196_7D7ADF596828",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_249A6590_08A4_C9CA_418B_0482F591060D_1_HS_0_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 1200
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_3BEA0F65_08A4_794A_4183_3629395D8112",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_249A6590_08A4_C9CA_418B_0482F591060D_1_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_3BEAEF65_08A4_794A_4193_736010206115",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_249A6590_08A4_C9CA_418B_0482F591060D_0_HS_2_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 1200
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_32F91371_096D_C94A_4193_DA6CF62AFC86",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_1_HS_0_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 1200
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_24D71EA9_08BC_3BDD_4183_4B1FB0740528",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_1_HS_1_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 1200
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_24D6CEA9_08BC_3BDD_4193_17AC412CAF28",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_1_HS_2_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 1200
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_24D66EA9_08BC_3BDD_4174_BAA2D049020A",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_1_HS_3_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 1200
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_24D62EA9_08BC_3BDD_41A0_435251835F23",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_0_HS_4_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_3BE9DF65_08A4_794A_4197_65DD0BB702B3",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_0_HS_5_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_3BE99F65_08A4_794A_4196_3246C656CD1D",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_154CA396_08E5_C9F7_4195_A380F78BF132_0_HS_6_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_3C77D8FA_0964_473E_4192_FBD509023EDA",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67_0_HS_0_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 1200
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_22D5B33A_08BC_493E_419B_F3D8FB6CF542",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_16FFCFA9_08A4_79DC_4179_F2C8A0AD3B67_0_HS_1_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 1200
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_22D5233A_08BC_493E_419E_C5A6223E5E47",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC_1_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_24D53EA8_08BC_3BDB_4167_F7C3668130C2",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC_1_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_24D4BEA9_08BC_3BDD_4198_D3ABFEA0838D",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_154DE298_08E4_4BFC_4156_5CB30ADD43CC_1_HS_2_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_24D47EA9_08BC_3BDD_417E_C20138637A0F",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A_0_HS_0_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 1200
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_1A01DDAB_0764_39DC_4198_34111398BECF",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_092EE613_0764_4ACC_419B_6A5A6B6D727A_0_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_1A019DAB_0764_39DC_419A_B821C1A8B7F7",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_0_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_1A05EDAA_0764_39DC_419B_AF01EEDCBA5E",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_09506697_0764_4BF3_4194_38CAF78B4C61_0_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_1A05BDAA_0764_39DC_4190_A4310D3883EF",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_154EA124_08E4_C6CB_418F_77BCF47DA002_1_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_24D3CEA8_08BC_3BDB_417A_839933C5C264",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_154EA124_08E4_C6CB_418F_77BCF47DA002_1_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_24D35EA8_08BC_3BDB_417C_34519E5E1060",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_154EA124_08E4_C6CB_418F_77BCF47DA002_1_HS_2_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_24D30EA8_08BC_3BDB_4172_26EBC200AF65",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_1A04DDA9_0764_39DC_4109_893DE5314C30",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_1A048DAA_0764_39DC_4196_93AB05382816",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_09533184_0764_49D4_4199_779FAE473EA3_0_HS_2_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_1A044DAA_0764_39DC_4196_4EED0B13B562",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF_0_HS_0_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 1200
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_4ECF23E2_0964_C949_4198_1EA8AC80BC48",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF_1_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_24D07EA7_08BC_3BD5_4180_9A1D009C23C8",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_1546FD05_08E4_3ED5_4199_B85FBD37C6BF_1_HS_2_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_24D02EA8_08BC_3BDB_419A_6F5AFE2CB34C",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_157134D2_08E4_CF4C_4145_8D870B9619D8_1_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_24D2AEA8_08BC_3BDB_4178_8054AEAED8F2",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_157134D2_08E4_CF4C_4145_8D870B9619D8_1_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_24D24EA8_08BC_3BDB_4194_BD3A1B835693",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_0950A7F4_0764_4934_418C_0B6C44B38002_0_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_1A07DDAA_0764_39DC_4156_2C2C6A0A3E21",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_0950A7F4_0764_4934_418C_0B6C44B38002_0_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_1A078DAA_0764_39DC_4156_FBDB5266F818",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003_0_HS_0_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 1200
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_32FF3373_096D_C94F_4190_C2CF5E062D1B",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003_1_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_3DE1FED7_089C_5B76_4190_2F918C25FA8C",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_266DB458_08A7_CF7A_419B_BC9AA1A48003_0_HS_2_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 1200
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_4EC673E5_0964_C94B_417C_F1F3A978E189",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_0_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_1A055DAA_0764_39DC_418F_63C84F2CD1B3",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_0_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_1A051DAA_0764_39DC_4189_E49B80EC0F7A",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_0_HS_2_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_1A06DDAA_0764_39DC_4187_D8D16EBB2140",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_095E3BE1_0764_594F_4161_2B6E77D284DB_0_HS_3_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 1200
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_4EF363E1_0964_C94B_4192_D1A5BA30099A",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_154E8D37_08E4_5934_418B_E927DD339473_1_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_24D5EEA8_08BC_3BDB_4181_7F8B66535007",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_154E8D37_08E4_5934_418B_E927DD339473_1_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_24D59EA8_08BC_3BDB_4172_1EB1C2D78F34",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_087EA2BE_0764_4B34_410A_869B481F27A0_0_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_1A009DAA_0764_39DC_4192_231FA04C3EF0",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_087EA2BE_0764_4B34_410A_869B481F27A0_0_HS_1_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 1200
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_24D1AEA7_08BC_3BD5_4150_44EF3EF1711A",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_1_HS_0_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 1200
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_3BEB5F65_08A4_794A_417A_9DB268AC779E",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_1_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_3BEB2F65_08A4_794A_4192_2C84D2C71FF4",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_1_HS_2_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 1200
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_3BEB9F65_08A4_794A_4170_BBC729932EF3",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_2F067956_08A4_3976_4193_2CE251F8CFCA_0_HS_3_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 1200
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_32F85373_096D_C94F_4192_BC1CDD53C575",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0_1_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_24D41EA9_08BC_3BDD_418B_5524E3D781C7",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0_1_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_24D7CEA9_08BC_3BDD_4181_ACFBBB98C262",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_154A4451_08E4_4F4C_4194_F5DBCC87ADC0_1_HS_2_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_24D76EA9_08BC_3BDD_419F_1BB3E65F18BD",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_245C3860_08A7_C74A_419E_6FB94BD78B25_0_HS_0_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 1200
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_32FE1374_096D_C949_4189_4152ECE35A2A",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_245C3860_08A7_C74A_419E_6FB94BD78B25_1_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_3DE2CED8_089C_5B7A_4195_7F05D82A6CDE",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_245C3860_08A7_C74A_419E_6FB94BD78B25_0_HS_2_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 1200
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_4EC153E5_0964_C94B_4195_4073DD4D825C",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_215FE1E1_08AC_C94A_419B_A2008A1B2FE9_1_HS_0_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 1200
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_3BE44F65_08A4_794A_4180_B25F8018FE2E",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_09509C0E_0764_3ED4_4191_29013B1A1609_0_HS_0_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_3BF19F63_08A4_794E_4181_0D2C956E8D08",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_09509C0E_0764_3ED4_4191_29013B1A1609_0_HS_1_0.png",
   "width": 800,
   "class": "ImageResourceLevel",
   "height": 1200
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_1A00EDAA_0764_39DC_4186_CA49AB48BF61",
 "frameCount": 24,
 "frameDuration": 41
},
{
 "levels": [
  {
   "url": "media/panorama_09509C0E_0764_3ED4_4191_29013B1A1609_0_HS_2_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 600
  }
 ],
 "class": "AnimatedImageResource",
 "rowCount": 6,
 "colCount": 4,
 "id": "AnimatedImageResource_242E4EA7_08BC_3BD5_415D_7330869D5348",
 "frameCount": 24,
 "frameDuration": 41
}],
 "defaultVRPointer": "laser",
 "class": "Player",
 "scrollBarWidth": 10,
 "mobileMipmappingEnabled": false,
 "minHeight": 20,
 "paddingLeft": 0,
 "vrPolyfillScale": 1,
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "borderSize": 0,
 "paddingTop": 0,
 "minWidth": 20,
 "height": "100%",
 "propagateClick": false,
 "borderRadius": 0,
 "buttonToggleFullscreen": [
  "this.Button_E03499BB_C1CB_F8AA_41D3_4FE9257021E4",
  "this.Button_E034D9BB_C1CB_F8AA_41E2_B095A959D2D2"
 ],
 "scrollBarColor": "#000000",
 "data": {
  "name": "Player446"
 },
 "horizontalAlign": "left",
 "scripts": {
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties, stopAudios){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); if(stopAudios) { self.resumeGlobalAudios(); } }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); if(stopAudios) { this.pauseGlobalAudios(); } popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return audio; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } return this.playGlobalAudio(audio, endCallback); },
  "openLink": function(url, name){  if(url == location.href) { return; } var isElectron = (window && window.process && window.process.versions && window.process.versions['electron']) || (navigator && navigator.userAgent && navigator.userAgent.indexOf('Electron') >= 0); if (name == '_blank' && isElectron) { if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf' || url.startsWith('file://')) { var shell = window.require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else if(isElectron && (name == '_top' || name == '_self')) { window.location = url; } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  var keepVisibility = this.getKey('keepVisibility_' + component.get('id')); if(keepVisibility) return; this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction.call(this); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); if(endObject == undefined) endObject = camera.get('idleSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "getOverlays": function(media){  switch(media.get('class')){ case 'Panorama': var overlays = media.get('overlays').concat() || []; var frames = media.get('frames'); for(var j = 0; j<frames.length; ++j){ overlays = overlays.concat(frames[j].get('overlays') || []); } return overlays; case 'Video360': case 'Map': return media.get('overlays') || []; default: return []; } },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, exclude){  var self = this; var item = playList.get('items')[index]; var media = item.get('media'); var player = item.get('player'); var caller = media.get('id'); var endFunc = function(){ if(playList.get('selectedIndex') != index) { if(hasState){ player.unbind('stateChange', stateChangeFunc, self); } self.resumeGlobalAudios(caller); } }; var stateChangeFunc = function(event){ var state = event.data.state; if(state == 'stopped'){ this.resumeGlobalAudios(caller); } else if(state == 'playing'){ this.pauseGlobalAudios(caller, exclude); } }; var mediaClass = media.get('class'); var hasState = mediaClass == 'Video360' || mediaClass == 'Video'; if(hasState){ player.bind('stateChange', stateChangeFunc, this); } this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunc, endFunc); },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; if(this.getPlayListItemByMedia(playList, media) != undefined) return playList; } return undefined; },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ var item = items[i]; if(item.get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return item; } } },
  "getPanoramaOverlayByName": function(panorama, name){  var overlays = this.getOverlays(panorama); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } return undefined; },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if (timeoutUserInteractionID) clearTimeout(timeoutUserInteractionID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var buttons = player.get('buttonPlayPause'); if(typeof buttons !== 'undefined' && player.get('state') == 'playing'){ if(!Array.isArray(buttons)) buttons = [buttons]; for(var i = 0; i<buttons.length; ++i) buttons[i].set('pressed', true); } },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return audio; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); return audio; },
  "historyGoForward": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.forward(); } },
  "autotriggerAtStart": function(playList, callback, once){  var onChange = function(event){ callback(); if(once == true) playList.unbind('change', onChange, this); }; playList.bind('change', onChange, this); },
  "getPixels": function(value){  var result = new RegExp('((\\+|\\-)?\\d+(\\.\\d*)?)(px|vw|vh|vmin|vmax)?', 'i').exec(value); if (result == undefined) { return 0; } var num = parseFloat(result[1]); var unit = result[4]; var vw = this.rootPlayer.get('actualWidth') / 100; var vh = this.rootPlayer.get('actualHeight') / 100; switch(unit) { case 'vw': return num * vw; case 'vh': return num * vh; case 'vmin': return num * Math.min(vw, vh); case 'vmax': return num * Math.max(vw, vh); default: return num; } },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "keepComponentVisibility": function(component, keep){  var key = 'keepVisibility_' + component.get('id'); var value = this.getKey(key); if(value == undefined && keep) { this.registerKey(key, keep); } else if(value != undefined && !keep) { this.unregisterKey(key); } },
  "initGA": function(){  var sendFunc = function(category, event, label) { ga('send', 'event', category, event, label); }; var media = this.getByClassName('Panorama'); media = media.concat(this.getByClassName('Video360')); media = media.concat(this.getByClassName('Map')); for(var i = 0, countI = media.length; i<countI; ++i){ var m = media[i]; var mediaLabel = m.get('label'); var overlays = this.getOverlays(m); for(var j = 0, countJ = overlays.length; j<countJ; ++j){ var overlay = overlays[j]; var overlayLabel = overlay.get('data') != undefined ? mediaLabel + ' - ' + overlay.get('data')['label'] : mediaLabel; switch(overlay.get('class')) { case 'HotspotPanoramaOverlay': case 'HotspotMapOverlay': var areas = overlay.get('areas'); for (var z = 0; z<areas.length; ++z) { areas[z].bind('click', sendFunc.bind(this, 'Hotspot', 'click', overlayLabel), this); } break; case 'CeilingCapPanoramaOverlay': case 'TripodCapPanoramaOverlay': overlay.bind('click', sendFunc.bind(this, 'Cap', 'click', overlayLabel), this); break; } } } var components = this.getByClassName('Button'); components = components.concat(this.getByClassName('IconButton')); for(var i = 0, countI = components.length; i<countI; ++i){ var c = components[i]; var componentLabel = c.get('data')['name']; c.bind('click', sendFunc.bind(this, 'Skin', 'click', componentLabel), this); } var items = this.getByClassName('PlayListItem'); var media2Item = {}; for(var i = 0, countI = items.length; i<countI; ++i) { var item = items[i]; var media = item.get('media'); if(!(media.get('id') in media2Item)) { item.bind('begin', sendFunc.bind(this, 'Media', 'play', media.get('label')), this); media2Item[media.get('id')] = item; } } },
  "init": function(){  if(!Object.hasOwnProperty('values')) { Object.values = function(o){ return Object.keys(o).map(function(e) { return o[e]; }); }; } var history = this.get('data')['history']; var playListChangeFunc = function(e){ var playList = e.source; var index = playList.get('selectedIndex'); if(index < 0) return; var id = playList.get('id'); if(!history.hasOwnProperty(id)) history[id] = new HistoryData(playList); history[id].add(index); }; var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i) { var playList = playLists[i]; playList.bind('change', playListChangeFunc, this); } },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "shareWhatsapp": function(url){  window.open('https://api.whatsapp.com/send/?text=' + encodeURIComponent(url), '_blank'); },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "getMediaWidth": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxW=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('width') > maxW) maxW = r.get('width'); } return maxW; }else{ return r.get('width') } default: return media.get('width'); } },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined || !(caller in window.pauseGlobalAudiosState)) return; var audiosPaused = window.pauseGlobalAudiosState[caller]; delete window.pauseGlobalAudiosState[caller]; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = audiosPaused.length-1; j>=0; --j) { var a = audiosPaused[j]; if(objAudios.indexOf(a) != -1) audiosPaused.splice(j, 1); } } for (var i = 0, count = audiosPaused.length; i<count; ++i) { var a = audiosPaused[i]; if (a.get('state') == 'paused') a.play(); } },
  "historyGoBack": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.back(); } },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "getMediaHeight": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxH=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('height') > maxH) maxH = r.get('height'); } return maxH; }else{ return r.get('height') } default: return media.get('height'); } },
  "existsKey": function(key){  return key in window; },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "getMediaFromPlayer": function(player){  switch(player.get('class')){ case 'PanoramaPlayer': return player.get('panorama') || player.get('video'); case 'VideoPlayer': case 'Video360Player': return player.get('video'); case 'PhotoAlbumPlayer': return player.get('photoAlbum'); case 'MapPlayer': return player.get('map'); } },
  "getKey": function(key){  return window[key]; },
  "setOverlayBehaviour": function(overlay, media, action){  var executeFunc = function() { switch(action){ case 'triggerClick': this.triggerOverlay(overlay, 'click'); break; case 'stop': case 'play': case 'pause': overlay[action](); break; case 'togglePlayPause': case 'togglePlayStop': if(overlay.get('state') == 'playing') overlay[action == 'togglePlayPause' ? 'pause' : 'stop'](); else overlay.play(); break; } if(window.overlaysDispatched == undefined) window.overlaysDispatched = {}; var id = overlay.get('id'); window.overlaysDispatched[id] = true; setTimeout(function(){ delete window.overlaysDispatched[id]; }, 2000); }; if(window.overlaysDispatched != undefined && overlay.get('id') in window.overlaysDispatched) return; var playList = this.getPlayListWithMedia(media, true); if(playList != undefined){ var item = this.getPlayListItemByMedia(playList, media); if(playList.get('items').indexOf(item) != playList.get('selectedIndex')){ var beginFunc = function(e){ item.unbind('begin', beginFunc, this); executeFunc.call(this); }; item.bind('begin', beginFunc, this); return; } } executeFunc.call(this); },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "pauseGlobalAudios": function(caller, exclude){  if (window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; if (window.pauseGlobalAudiosList == undefined) window.pauseGlobalAudiosList = []; if (caller in window.pauseGlobalAudiosState) { return; } var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if (window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); var audiosPaused = []; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = 0; j<objAudios.length; ++j) { var a = objAudios[j]; if(audiosPaused.indexOf(a) == -1) audiosPaused.push(a); } } window.pauseGlobalAudiosState[caller] = audiosPaused; for (var i = 0, count = audios.length; i < count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); audiosPaused.push(a); } } },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "unregisterKey": function(key){  delete window[key]; },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "setStartTimeVideo": function(video, time){  var items = this.getPlayListItems(video); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; var player = item.get('player'); if(player.get('video') == video && player.get('state') == 'playing') { player.seek(time); } else { startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } } },
  "changeBackgroundWhilePlay": function(playList, index, color){  var stopFunction = function(event){ playListItem.unbind('stop', stopFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playListItem.bind('stop', stopFunction, this); } },
  "setMainMediaByIndex": function(index){  var item = undefined; if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); item = this.mainPlayList.get('items')[index]; } return item; },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose.call(this, true); } }; var onBeginFunction = function() { item.unbind('begin', onBeginFunction, self); var media = item.get('media'); if(media.get('class') != 'Panorama' || (media.get('camera') != undefined && media.get('camera').get('initialSequence') != undefined)){ player.bind('stateChange', stateChangeFunction, self); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose.call(this, false); } }; var disposeCallback = function(){ dispose.call(this, false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, this); }; itemDispatcher.bind('end', restoreInitialPositionFunction, this); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } if(player){ item.unbind('begin', onBeginFunction, this); player.unbind('stateChange', stateChangeFunction, this); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, this); } } if(sameViewerArea){ var currentMedia = this.getMediaFromPlayer(player); if(currentMedia == undefined || currentMedia == item.get('media')){ playListDispatcher.set('selectedIndex', indexDispatcher); } if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, this); } else{ viewerArea.set('visible', viewerVisibility); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { mediaDispatcher = this.getMediaFromPlayer(currentPlayer); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var player = item.get('player'); var viewerArea = player.get('viewerArea'); var viewerVisibility = viewerArea.get('visible'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var buttons = []; var addButtons = function(property){ var value = player.get(property); if(value == undefined) return; if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } if(player != itemDispatcher.get('player') || !mediaDispatcherByParam){ item.bind('begin', onBeginFunction, self); } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "registerKey": function(key, value){  window[key] = value; },
  "setStartTimeVideoSync": function(video, player){  this.setStartTimeVideo(video, player.get('currentTime')); },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "triggerOverlay": function(overlay, eventName){  if(overlay.get('areas') != undefined) { var areas = overlay.get('areas'); for(var i = 0; i<areas.length; ++i) { areas[i].trigger(eventName); } } else { overlay.trigger(eventName); } },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchDevice') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "getPlayListItemByMedia": function(playList, media){  var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media) return item; } return undefined; },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, stopAudios){  var self = this; var closeFunction = function(){ playList.set('selectedIndex', -1); self.MainViewer.set('toolTipEnabled', true); if(stopAudios) { self.resumeGlobalAudios(); } this.resumePlayers(playersPaused, !stopAudios); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var getWinValue = function(property){ return w.get(property) || 0; }; var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = self.getMediaWidth(media); var mediaHeight = self.getMediaHeight(media); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = getWinValue('footerHeight'); var headerHeight = getWinValue('headerHeight'); if(!headerHeight) { var closeButtonHeight = getWinValue('closeButtonIconHeight') + getWinValue('closeButtonPaddingTop') + getWinValue('closeButtonPaddingBottom'); var titleHeight = self.getPixels(getWinValue('titleFontSize')) + getWinValue('titlePaddingTop') + getWinValue('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += getWinValue('headerPaddingTop') + getWinValue('headerPaddingBottom'); } var contentWindowWidth = windowWidth - getWinValue('bodyPaddingLeft') - getWinValue('bodyPaddingRight') - getWinValue('paddingLeft') - getWinValue('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - getWinValue('bodyPaddingTop') - getWinValue('bodyPaddingBottom') - getWinValue('paddingTop') - getWinValue('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + getWinValue('bodyPaddingLeft') + getWinValue('bodyPaddingRight') + getWinValue('paddingLeft') + getWinValue('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + getWinValue('bodyPaddingTop') + getWinValue('bodyPaddingBottom') + getWinValue('paddingTop') + getWinValue('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - getWinValue('actualWidth')) * 0.5); w.set('y', (parentHeight - getWinValue('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var mediaClass = media.get('class'); var isVideo = mediaClass == 'Video' || mediaClass == 'Video360'; playList.set('selectedIndex', 0); if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); playList.get('items')[0].get('player').play(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); if(stopAudios) { this.pauseGlobalAudios(); } var playersPaused = this.pauseCurrentPlayers(!stopAudios); w.bind('close', closeFunction, this); w.show(this, true); }
 },
 "overflow": "visible",
 "paddingRight": 0,
 "gap": 10,
 "scrollBarVisible": "rollOver",
 "layout": "absolute",
 "downloadEnabled": false
};

    
    function HistoryData(playList) {
        this.playList = playList;
        this.list = [];
        this.pointer = -1;
    }

    HistoryData.prototype.add = function(index){
        if(this.pointer < this.list.length && this.list[this.pointer] == index) {
            return;
        }
        ++this.pointer;
        this.list.splice(this.pointer, this.list.length - this.pointer, index);
    };

    HistoryData.prototype.back = function(){
        if(!this.canBack()) return;
        this.playList.set('selectedIndex', this.list[--this.pointer]);
    };

    HistoryData.prototype.forward = function(){
        if(!this.canForward()) return;
        this.playList.set('selectedIndex', this.list[++this.pointer]);
    };

    HistoryData.prototype.canBack = function(){
        return this.pointer > 0;
    };

    HistoryData.prototype.canForward = function(){
        return this.pointer >= 0 && this.pointer < this.list.length-1;
    };
    //

    if(script.data == undefined)
        script.data = {};
    script.data["history"] = {};    //playListID -> HistoryData

    TDV.PlayerAPI.defineScript(script);
})();
