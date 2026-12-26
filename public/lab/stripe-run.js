globalThis.stripeRecording = {
  "revision": "fb97455d3055fac9e3442a2d9787c3157fcb3d8c",
  "modified": true,
  "runs": [
    {
      "scenario": "limited",
      "capturedAt": "2026-12-25T13:54:35.730Z",
      "quota": 8,
      "before": {
        "redis": 8,
        "mysql": 8
      },
      "after": {
        "redis": 0,
        "mysql": 0
      },
      "requests": [
        {
          "diner": 1,
          "sent": 0,
          "reply": 14,
          "outcome": "created",
          "observed": 32,
          "order": 1,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 2,
          "sent": 0,
          "reply": 11,
          "outcome": "created",
          "observed": 33,
          "order": 2,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 3,
          "sent": 1,
          "reply": 11,
          "outcome": "sold_out"
        },
        {
          "diner": 4,
          "sent": 1,
          "reply": 10,
          "outcome": "sold_out"
        },
        {
          "diner": 5,
          "sent": 1,
          "reply": 14,
          "outcome": "created",
          "observed": 33,
          "order": 3,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 6,
          "sent": 1,
          "reply": 13,
          "outcome": "created",
          "observed": 32,
          "order": 4,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 7,
          "sent": 1,
          "reply": 12,
          "outcome": "created",
          "observed": 33,
          "order": 5,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 8,
          "sent": 1,
          "reply": 13,
          "outcome": "created",
          "observed": 33,
          "order": 6,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 9,
          "sent": 1,
          "reply": 12,
          "outcome": "created",
          "observed": 33,
          "order": 7,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 10,
          "sent": 1,
          "reply": 11,
          "outcome": "created",
          "observed": 32,
          "order": 8,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 11,
          "sent": 10,
          "reply": 14,
          "outcome": "sold_out"
        },
        {
          "diner": 12,
          "sent": 11,
          "reply": 31,
          "outcome": "sold_out"
        },
        {
          "diner": 13,
          "sent": 11,
          "reply": 31,
          "outcome": "sold_out"
        },
        {
          "diner": 14,
          "sent": 11,
          "reply": 31,
          "outcome": "sold_out"
        },
        {
          "diner": 15,
          "sent": 12,
          "reply": 19,
          "outcome": "sold_out"
        },
        {
          "diner": 16,
          "sent": 12,
          "reply": 31,
          "outcome": "sold_out"
        },
        {
          "diner": 17,
          "sent": 13,
          "reply": 19,
          "outcome": "sold_out"
        },
        {
          "diner": 18,
          "sent": 13,
          "reply": 30,
          "outcome": "sold_out"
        },
        {
          "diner": 19,
          "sent": 14,
          "reply": 31,
          "outcome": "sold_out"
        },
        {
          "diner": 20,
          "sent": 14,
          "reply": 18,
          "outcome": "sold_out"
        },
        {
          "diner": 21,
          "sent": 14,
          "reply": 19,
          "outcome": "sold_out"
        },
        {
          "diner": 22,
          "sent": 18,
          "reply": 24,
          "outcome": "sold_out"
        },
        {
          "diner": 23,
          "sent": 19,
          "reply": 23,
          "outcome": "sold_out"
        },
        {
          "diner": 24,
          "sent": 19,
          "reply": 23,
          "outcome": "sold_out"
        },
        {
          "diner": 25,
          "sent": 19,
          "reply": 24,
          "outcome": "sold_out"
        },
        {
          "diner": 26,
          "sent": 23,
          "reply": 26,
          "outcome": "sold_out"
        },
        {
          "diner": 27,
          "sent": 23,
          "reply": 31,
          "outcome": "sold_out"
        },
        {
          "diner": 28,
          "sent": 24,
          "reply": 31,
          "outcome": "sold_out"
        },
        {
          "diner": 29,
          "sent": 24,
          "reply": 25,
          "outcome": "sold_out"
        },
        {
          "diner": 30,
          "sent": 25,
          "reply": 27,
          "outcome": "sold_out"
        }
      ],
      "timeout": 1860000,
      "release": {
        "order": 2,
        "cancelFailed": true,
        "retryFailed": true,
        "unblockedAt": 37938
      },
      "payment": {
        "order": 3,
        "automatic": false,
        "provider": "stripe",
        "webhook": true,
        "closedAt": 36051
      },
      "settings": {
        "requests": 30,
        "quota": 8,
        "concurrency": 10,
        "diners": 30,
        "seconds": 1860
      },
      "snapshots": [
        {
          "at": 528,
          "redis": 0,
          "mysql": 0,
          "states": [
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ]
          ]
        },
        {
          "at": 36051,
          "redis": 0,
          "mysql": 0,
          "states": [
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "paid",
              "confirmed"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ]
          ]
        },
        {
          "at": 36728,
          "redis": 0,
          "mysql": 6,
          "states": [
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "held"
            ],
            [
              "paid",
              "confirmed"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ]
          ]
        },
        {
          "at": 40136,
          "redis": 0,
          "mysql": 7,
          "states": [
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "paid",
              "confirmed"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ]
          ]
        }
      ],
      "traces": [
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7109,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 100,
            "duration": 2836,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 390,
            "duration": 2371,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 479,
            "duration": 2237,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 3092,
            "duration": 3573,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 6671,
            "duration": 122,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 8292,
            "duration": 9797,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 8300,
            "duration": 9686,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 8669,
            "duration": 923,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 9054,
            "duration": 106,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 9061,
            "duration": 8,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 9630,
            "duration": 4993,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 9830,
            "duration": 4646,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 9924,
            "duration": 4530,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 10017,
            "duration": 4430,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 14647,
            "duration": 427,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 447169,
            "duration": 34,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 36157790,
            "duration": 7088,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 36159744,
            "duration": 4955,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 36160157,
            "duration": 4317,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 36160373,
            "duration": 4041,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 36160486,
            "duration": 3887,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 36445230,
            "duration": 76,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6777,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 68,
            "duration": 3877,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2329,
            "duration": 1303,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2344,
            "duration": 1255,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 4122,
            "duration": 2242,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 6370,
            "duration": 160,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 7976,
            "duration": 11855,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 8116,
            "duration": 11484,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 8395,
            "duration": 1441,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 8562,
            "duration": 282,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 8633,
            "duration": 90,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 9857,
            "duration": 5998,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 10640,
            "duration": 5109,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 10665,
            "duration": 5018,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 10693,
            "duration": 4969,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 15864,
            "duration": 1949,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 459642,
            "duration": 19,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 36164974,
            "duration": 4692,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 36167135,
            "duration": 2434,
            "parent": 17,
            "kind": "client",
            "error": true
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 36167349,
            "duration": 2143,
            "parent": 18,
            "kind": "server",
            "error": true
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 36167374,
            "duration": 1903,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 36167396,
            "duration": 1806,
            "parent": 20,
            "error": true
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 36455905,
            "duration": 59,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6178,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 24,
            "duration": 2738,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 327,
            "duration": 2375,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1349,
            "duration": 1344,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2776,
            "duration": 3380,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6119,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 30,
            "duration": 2971,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 279,
            "duration": 2583,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 291,
            "duration": 2483,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 3017,
            "duration": 3064,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6395,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 56,
            "duration": 4139,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 140,
            "duration": 3118,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 155,
            "duration": 3096,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 4203,
            "duration": 1811,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 6017,
            "duration": 14,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 7513,
            "duration": 10753,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 7640,
            "duration": 10329,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 7857,
            "duration": 1609,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 8311,
            "duration": 167,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 8325,
            "duration": 11,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 9506,
            "duration": 4839,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 10026,
            "duration": 4275,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 10052,
            "duration": 4232,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 10541,
            "duration": 3736,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 14356,
            "duration": 733,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 448584,
            "duration": 34,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "payment",
            "operation": "rabbitmq.lab.checkout.requested.consume",
            "start": 9560073,
            "duration": 536095,
            "parent": 16
          },
          {
            "service": "payment",
            "operation": "stripe_processor.create_payment_link",
            "start": 9560349,
            "duration": 528044,
            "parent": 17
          },
          {
            "service": "payment",
            "operation": "order_grpc.update_order",
            "start": 10088404,
            "duration": 7681,
            "parent": 17
          },
          {
            "service": "payment",
            "operation": "orderpb.OrderService/UpdateOrder",
            "start": 10092408,
            "duration": 3669,
            "parent": 19,
            "kind": "client"
          },
          {
            "service": "order",
            "operation": "orderpb.OrderService/UpdateOrder",
            "start": 10093419,
            "duration": 2482,
            "parent": 20,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 36157297,
            "duration": 1492,
            "parent": 7
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6490,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 23,
            "duration": 2735,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 215,
            "duration": 2473,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 258,
            "duration": 2421,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2784,
            "duration": 3270,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 6058,
            "duration": 242,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 7711,
            "duration": 11784,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 7717,
            "duration": 11568,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 7961,
            "duration": 1611,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 8377,
            "duration": 138,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 8386,
            "duration": 5,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 9593,
            "duration": 7740,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 10298,
            "duration": 6685,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 10385,
            "duration": 6581,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 10433,
            "duration": 6528,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 17337,
            "duration": 642,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 454796,
            "duration": 30,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 36164270,
            "duration": 4775,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 36166809,
            "duration": 2207,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 36166965,
            "duration": 1978,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 36166994,
            "duration": 1934,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 36167018,
            "duration": 1905,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 36453537,
            "duration": 34,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6384,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 26,
            "duration": 2800,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 986,
            "duration": 1738,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1014,
            "duration": 1701,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2843,
            "duration": 3145,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 5991,
            "duration": 28,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 7568,
            "duration": 11533,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 7679,
            "duration": 10869,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 7930,
            "duration": 1651,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 8278,
            "duration": 183,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 8294,
            "duration": 54,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 9589,
            "duration": 6370,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 10665,
            "duration": 5241,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 10692,
            "duration": 5200,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 10830,
            "duration": 5055,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 15968,
            "duration": 886,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 450458,
            "duration": 13,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 36157361,
            "duration": 7215,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 36159464,
            "duration": 5081,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 36160314,
            "duration": 4154,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 36160372,
            "duration": 4082,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 36160425,
            "duration": 3999,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 36449482,
            "duration": 42,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6319,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 39,
            "duration": 2825,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 172,
            "duration": 2502,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 183,
            "duration": 2401,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2891,
            "duration": 3072,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 5965,
            "duration": 275,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 7582,
            "duration": 10023,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 7591,
            "duration": 9485,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 7828,
            "duration": 1690,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 8140,
            "duration": 269,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 8193,
            "duration": 83,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 9531,
            "duration": 3658,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 10092,
            "duration": 2930,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 10179,
            "duration": 2780,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 10217,
            "duration": 2727,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 13205,
            "duration": 834,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 443583,
            "duration": 66,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 36157065,
            "duration": 9927,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 36159012,
            "duration": 7949,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 36159433,
            "duration": 7443,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 36160424,
            "duration": 6418,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 36160508,
            "duration": 6307,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 36445545,
            "duration": 33,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6107,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 13,
            "duration": 2857,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1002,
            "duration": 1827,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1682,
            "duration": 1139,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2880,
            "duration": 2789,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 5680,
            "duration": 65,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 7311,
            "duration": 11860,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 7402,
            "duration": 11566,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 7614,
            "duration": 1781,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 8027,
            "duration": 190,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 8046,
            "duration": 135,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 9427,
            "duration": 7559,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 10700,
            "duration": 5949,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 10719,
            "duration": 5904,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 10734,
            "duration": 5810,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 16992,
            "duration": 711,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 455475,
            "duration": 43,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 36158523,
            "duration": 6674,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 36160321,
            "duration": 4837,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 36160729,
            "duration": 4371,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 36160765,
            "duration": 4319,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 36160794,
            "duration": 4280,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 36451179,
            "duration": 42,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6000,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 80,
            "duration": 2751,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 865,
            "duration": 1919,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 904,
            "duration": 1866,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2845,
            "duration": 2824,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 5672,
            "duration": 39,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 7238,
            "duration": 11857,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 7364,
            "duration": 11529,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 7616,
            "duration": 1616,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 7982,
            "duration": 135,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 7993,
            "duration": 4,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 9239,
            "duration": 5507,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 9829,
            "duration": 4787,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 9843,
            "duration": 4758,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 10652,
            "duration": 3942,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 14758,
            "duration": 1478,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 449701,
            "duration": 19,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 36156879,
            "duration": 10489,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 36159129,
            "duration": 8206,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 36159981,
            "duration": 7252,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 36160041,
            "duration": 7180,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 36160091,
            "duration": 7119,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 36447213,
            "duration": 82,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 1744,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 53,
            "duration": 1166,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 285,
            "duration": 785,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 326,
            "duration": 709,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1248,
            "duration": 342,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 14445,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 12,
            "duration": 14190,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 574,
            "duration": 13457,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 577,
            "duration": 13443,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 14213,
            "duration": 195,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 14633,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 49,
            "duration": 14292,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 659,
            "duration": 13570,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 671,
            "duration": 13532,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 14384,
            "duration": 223,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 14395,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 11,
            "duration": 14165,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 499,
            "duration": 13568,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 510,
            "duration": 13545,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 14184,
            "duration": 182,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 2317,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 23,
            "duration": 1946,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 576,
            "duration": 921,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 600,
            "duration": 884,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1974,
            "duration": 296,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 14326,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 21,
            "duration": 14053,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 539,
            "duration": 13371,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 550,
            "duration": 13331,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 14096,
            "duration": 195,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 2273,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 15,
            "duration": 1967,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 500,
            "duration": 1211,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 504,
            "duration": 1195,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1992,
            "duration": 272,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 14353,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 11,
            "duration": 14108,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 530,
            "duration": 13541,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 535,
            "duration": 13527,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 14130,
            "duration": 186,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 13998,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 19,
            "duration": 13717,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 114,
            "duration": 13423,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 140,
            "duration": 13342,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 13740,
            "duration": 253,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 1827,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 15,
            "duration": 1498,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 150,
            "duration": 1220,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 157,
            "duration": 1193,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1531,
            "duration": 267,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 2292,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 49,
            "duration": 1934,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 403,
            "duration": 1532,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 420,
            "duration": 1482,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1989,
            "duration": 296,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 2634,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 46,
            "duration": 2279,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 207,
            "duration": 1353,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 236,
            "duration": 1296,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2336,
            "duration": 202,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 2035,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 18,
            "duration": 1668,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 214,
            "duration": 751,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 260,
            "duration": 688,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1712,
            "duration": 298,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 902,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 17,
            "duration": 669,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 109,
            "duration": 358,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 128,
            "duration": 322,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 696,
            "duration": 170,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 2145,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 47,
            "duration": 1583,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 288,
            "duration": 1013,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 305,
            "duration": 987,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1650,
            "duration": 405,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 828,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 36,
            "duration": 607,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 199,
            "duration": 371,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 211,
            "duration": 347,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 653,
            "duration": 133,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 5454,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 19,
            "duration": 5174,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 125,
            "duration": 4978,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 145,
            "duration": 4942,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5202,
            "duration": 245,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 5472,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 21,
            "duration": 5200,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 230,
            "duration": 4779,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 245,
            "duration": 4730,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5229,
            "duration": 236,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 789,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 22,
            "duration": 593,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 171,
            "duration": 370,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 184,
            "duration": 343,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 624,
            "duration": 136,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 618,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 16,
            "duration": 448,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 105,
            "duration": 298,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 113,
            "duration": 275,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 476,
            "duration": 123,
            "parent": 0
          }
        ]
      ],
      "orderTraces": [
        [
          {
            "kind": "release",
            "at": 37447121,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 1626,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 34,
                "duration": 1570,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 322,
                "duration": 1187,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 377,
                "duration": 1096,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 417,
                "duration": 1034,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 39446190,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 1112,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 12,
                "duration": 1088,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 188,
                "duration": 821,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 216,
                "duration": 771,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 238,
                "duration": 734,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 37448758,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 1635,
                "parent": null,
                "error": true
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 10,
                "duration": 1556,
                "parent": 0,
                "kind": "client",
                "error": true
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 137,
                "duration": 1344,
                "parent": 1,
                "kind": "server",
                "error": true
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 155,
                "duration": 1249,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 178,
                "duration": 1155,
                "parent": 3,
                "error": true
              }
            ]
          },
          {
            "kind": "release",
            "at": 39447306,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 1127,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 9,
                "duration": 1109,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 95,
                "duration": 958,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 109,
                "duration": 921,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 122,
                "duration": 896,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "webhook",
            "at": 35377811,
            "spans": [
              {
                "service": "payment",
                "operation": "POST /api/webhook",
                "start": 0,
                "duration": 1384,
                "parent": null,
                "kind": "server"
              },
              {
                "service": "payment",
                "operation": "rabbitmq.order.paid.publish",
                "start": 1103,
                "duration": 182,
                "parent": 0,
                "kind": "producer"
              },
              {
                "service": "order",
                "operation": "rabbitmq.order.paid.consume",
                "start": 3943,
                "duration": 12273,
                "parent": 1
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 7750,
                "duration": 8307,
                "parent": 2,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 8808,
                "duration": 6860,
                "parent": 3,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 9377,
                "duration": 6190,
                "parent": 4
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 9630,
                "duration": 5832,
                "parent": 5
              }
            ]
          },
          {
            "kind": "confirm",
            "at": 35445866,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.confirm",
                "start": 0,
                "duration": 2147,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 52,
                "duration": 2085,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 338,
                "duration": 1607,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 439,
                "duration": 1428,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 700,
                "duration": 1073,
                "parent": 3
              }
            ]
          },
          {
            "kind": "confirm",
            "at": 37450408,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.confirm",
                "start": 0,
                "duration": 734,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 12,
                "duration": 714,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 151,
                "duration": 506,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 174,
                "duration": 469,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 196,
                "duration": 437,
                "parent": 3
              }
            ]
          },
          {
            "kind": "confirm",
            "at": 39448438,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.confirm",
                "start": 0,
                "duration": 626,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 7,
                "duration": 612,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 89,
                "duration": 475,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 106,
                "duration": 447,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 119,
                "duration": 424,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 37451145,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 625,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 8,
                "duration": 610,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 70,
                "duration": 496,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 86,
                "duration": 469,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 97,
                "duration": 449,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 39449066,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 508,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 5,
                "duration": 498,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 85,
                "duration": 373,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 94,
                "duration": 356,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 100,
                "duration": 343,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 37452798,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 387,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 3,
                "duration": 381,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 54,
                "duration": 300,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 60,
                "duration": 289,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 70,
                "duration": 272,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 39450696,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 636,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 4,
                "duration": 628,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 49,
                "duration": 477,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 54,
                "duration": 434,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 60,
                "duration": 421,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 37451773,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 512,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 5,
                "duration": 503,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 54,
                "duration": 407,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 62,
                "duration": 380,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 72,
                "duration": 364,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 39449577,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 545,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 5,
                "duration": 535,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 58,
                "duration": 442,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 69,
                "duration": 423,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 91,
                "duration": 396,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 37453187,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 465,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 3,
                "duration": 458,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 65,
                "duration": 364,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 70,
                "duration": 340,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 74,
                "duration": 330,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 39451340,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 654,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 6,
                "duration": 643,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 86,
                "duration": 508,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 98,
                "duration": 487,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 110,
                "duration": 471,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 37452287,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 509,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 4,
                "duration": 501,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 107,
                "duration": 354,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 115,
                "duration": 338,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 122,
                "duration": 324,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 39450123,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 571,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 7,
                "duration": 558,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 79,
                "duration": 448,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 92,
                "duration": 429,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 99,
                "duration": 416,
                "parent": 3
              }
            ]
          }
        ]
      ]
    }
  ]
};
