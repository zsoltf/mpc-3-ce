#ifndef MPCLEARN_UI_MPC_3_11_0_12_PROFILE_H
#define MPCLEARN_UI_MPC_3_11_0_12_PROFILE_H

/* Exact 3.11.0.12 Gen1 private host ABI. Coordinates and consumed layouts are traced
 * through RTTI constructors/destructors, actual callback dispatch, and native
 * branch/literal expressions. Exact admission is owned by native-preferences-prepare.py.
 * Allocator entries are observed veneers to named ELF imports. ListRow is
 * already a vptr; the other table coordinates name their eight-byte headers.
 * Sizes and table lengths below are unchanged by measured native evidence.
 * Private host ABI profile. Consumers admit the exact executable before
 * passing its load bias to the toolkit. Public screens never include this. */
#define MPC_UI_PROFILE_MPC_3_11_0_12 0x030b000cu
#define MPC_UI_PROFILE_MPC_SHA256 \
    "d12a66a2f25c52c423c21eb73b71b6ff0054ea54cf1e24e6be3948f16d7f9864"

#define MPC_UI_RVA_ALLOCATE 0x3aadd00u
#define MPC_UI_RVA_SIZED_DELETE 0x3aadd18u
#define MPC_UI_RVA_STRING_CTOR 0x9a7000u
#define MPC_UI_RVA_STRING_DTOR 0x957d28u
#define MPC_UI_RVA_SET_COLOUR 0xb7f550u
#define MPC_UI_RVA_BUTTON_CTOR 0xc18a9cu
#define MPC_UI_RVA_BUTTON_DTOR 0xc27790u
#define MPC_UI_RVA_LABEL_CTOR 0xc23908u
#define MPC_UI_RVA_LABEL_DTOR 0xc2325cu
#define MPC_UI_RVA_LABEL_SET_TEXT 0xc52784u
#define MPC_UI_RVA_LABEL_SET_JUSTIFICATION 0xbd5e3cu
#define MPC_UI_RVA_COMPONENT_SET_INTERCEPTS_MOUSE 0xb7ec5cu
#define MPC_UI_RVA_LIST_CTOR 0xc2b6d0u
#define MPC_UI_RVA_LIST_DTOR 0xc1c7e8u
#define MPC_UI_RVA_LIST_SET_MODEL 0xc0d844u
#define MPC_UI_RVA_LIST_UPDATE_CONTENT 0xc0cf70u
#define MPC_UI_RVA_LIST_SET_ROW_HEIGHT 0xc0d4bcu
#define MPC_UI_RVA_LIST_SELECT_ROW 0xc40b78u
#define MPC_UI_RVA_LIST_GET_VIEWPORT 0xbad220u
#define MPC_UI_RVA_LIST_SELECT_ON_DOWN 0xbad15cu
#define MPC_UI_RVA_COMPONENT_ADD_MOUSE_LISTENER 0xb7fdc0u
#define MPC_UI_RVA_COMPONENT_REMOVE_MOUSE_LISTENER 0xb7ffd4u
#define MPC_UI_RVA_MOUSE_EVENT_RELATIVE 0xbe1000u
#define MPC_UI_RVA_LIST_ROW_VTABLE 0x6f26e60u
#define MPC_UI_RVA_VIEWPORT_SET_DRAG 0xbcfa14u
#define MPC_UI_RVA_SLIDER_CTOR 0xc58a44u
#define MPC_UI_RVA_SLIDER_DTOR 0xc47e88u
#define MPC_UI_RVA_SLIDER_SET_STYLE 0xc586c8u
#define MPC_UI_RVA_SLIDER_SET_RANGE 0xc59af4u
#define MPC_UI_RVA_SLIDER_SET_TEXT_BOX 0xc58610u
#define MPC_UI_RVA_SLIDER_ADD_LISTENER 0xbada5cu
#define MPC_UI_RVA_SLIDER_REMOVE_LISTENER 0xbadb50u
#define MPC_UI_RVA_SLIDER_GET_VALUE 0xbadef8u
#define MPC_UI_RVA_SLIDER_SET_VALUE 0xc59914u
#define MPC_UI_RVA_ADD_CHILD 0xc0ba14u
#define MPC_UI_RVA_REMOVE_CHILD 0xc0b9b0u
#define MPC_UI_RVA_SET_BOUNDS 0xbee430u
#define MPC_UI_RVA_SET_VISIBLE 0xc050acu
#define MPC_UI_RVA_SET_ALWAYS_ON_TOP 0xc08618u
#define MPC_UI_RVA_SET_TOGGLE 0xc017c4u
#define MPC_UI_RVA_REPAINT 0xbd5008u
#define MPC_UI_RVA_GRAPHICS_SET_COLOUR 0xa92018u
#define MPC_UI_RVA_GRAPHICS_SET_FONT 0xa92890u
#define MPC_UI_RVA_GRAPHICS_FILL_ALL 0xa92e54u
#define MPC_UI_RVA_GRAPHICS_DRAW_FITTED_TEXT 0xaee398u
#define MPC_UI_RVA_BUTTON_VTABLE 0x6f29f18u
#define MPC_UI_RVA_LIST_MODEL_VTABLE 0x6f674a4u
#define MPC_UI_RVA_IMAGE_CREATE 0xa70ed4u
#define MPC_UI_RVA_IMAGE_BITMAP 0xaf6efcu
#define MPC_UI_RVA_IMAGE_RELEASE 0xa73de4u
#define MPC_UI_RVA_GRAPHICS_DRAW_IMAGE 0xa95944u
#define MPC_UI_RVA_IMAGE_TYPE_VTABLE 0x6f256b0u
#define MPC_UI_RVA_SOFTWARE_PIXEL_VTABLE 0x6f25480u
#define MPC_UI_RVA_TEXT_SESSION_CTOR 0x185df54u
#define MPC_UI_RVA_TEXT_OPEN 0x185e29cu
#define MPC_UI_RVA_TEXT_CLOSE 0x185e604u
#define MPC_UI_RVA_STRING_ASSIGN 0x96bc68u
#define MPC_UI_RVA_STRING_UTF8 0x97943cu

#define MPC_UI_BUTTON_BYTES 0x100u
#define MPC_UI_LABEL_BYTES 0x100u
#define MPC_UI_BUTTON_VTABLE_BYTES 212u
#define MPC_UI_LIST_BYTES 0xacu
#define MPC_UI_SLIDER_BYTES 0xccu
#define MPC_UI_LIST_MODEL_VTABLE_BYTES 68u
#define MPC_UI_LIST_BACKGROUND_COLOUR_ID 0x01002800
#define MPC_UI_LABEL_BACKGROUND_COLOUR_ID 0x01000280
#define MPC_UI_LABEL_TEXT_COLOUR_ID 0x01000281
#define MPC_UI_LIST_DRAG_THRESHOLD 8.0f

#endif
