globalThis.stripeFullRecording = {
  "revision": "fb97455d3055fac9e3442a2d9787c3157fcb3d8c",
  "modified": true,
  "runs": [
    {
      "scenario": "limited",
      "capturedAt": "2026-12-26T03:40:30.295Z",
      "quota": 6,
      "before": {
        "redis": 6,
        "mysql": 6
      },
      "after": {
        "redis": 0,
        "mysql": 0
      },
      "requests": [
        {
          "diner": 1,
          "sent": 0,
          "reply": 10,
          "outcome": "created",
          "observed": 27,
          "order": 1,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 2,
          "sent": 0,
          "reply": 12,
          "outcome": "created",
          "observed": 27,
          "order": 2,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 3,
          "sent": 1,
          "reply": 8,
          "outcome": "created",
          "observed": 27,
          "order": 3,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 4,
          "sent": 1,
          "reply": 11,
          "outcome": "created",
          "observed": 27,
          "order": 4,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 5,
          "sent": 1,
          "reply": 9,
          "outcome": "created",
          "observed": 28,
          "order": 5,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 6,
          "sent": 8,
          "reply": 13,
          "outcome": "created",
          "observed": 27,
          "order": 6,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 7,
          "sent": 9,
          "reply": 15,
          "outcome": "sold_out"
        },
        {
          "diner": 8,
          "sent": 10,
          "reply": 16,
          "outcome": "sold_out"
        },
        {
          "diner": 9,
          "sent": 11,
          "reply": 16,
          "outcome": "sold_out"
        },
        {
          "diner": 10,
          "sent": 12,
          "reply": 16,
          "outcome": "sold_out"
        },
        {
          "diner": 11,
          "sent": 13,
          "reply": 16,
          "outcome": "sold_out"
        },
        {
          "diner": 12,
          "sent": 15,
          "reply": 19,
          "outcome": "sold_out"
        },
        {
          "diner": 13,
          "sent": 16,
          "reply": 21,
          "outcome": "sold_out"
        },
        {
          "diner": 14,
          "sent": 16,
          "reply": 22,
          "outcome": "sold_out"
        },
        {
          "diner": 15,
          "sent": 16,
          "reply": 22,
          "outcome": "sold_out"
        },
        {
          "diner": 16,
          "sent": 16,
          "reply": 21,
          "outcome": "sold_out"
        },
        {
          "diner": 17,
          "sent": 19,
          "reply": 22,
          "outcome": "sold_out"
        },
        {
          "diner": 18,
          "sent": 21,
          "reply": 24,
          "outcome": "sold_out"
        },
        {
          "diner": 19,
          "sent": 21,
          "reply": 24,
          "outcome": "sold_out"
        },
        {
          "diner": 20,
          "sent": 22,
          "reply": 24,
          "outcome": "sold_out"
        }
      ],
      "timeout": 1860000,
      "release": {
        "order": 2,
        "cancelFailed": true,
        "retryFailed": true,
        "unblockedAt": 47142
      },
      "payment": {
        "order": 3,
        "automatic": false,
        "provider": "stripe",
        "webhook": true,
        "closedAt": 46373
      },
      "settings": {
        "requests": 20,
        "quota": 6,
        "concurrency": 5,
        "diners": 20,
        "seconds": 1860
      },
      "snapshots": [
        {
          "at": 525,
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
            ]
          ]
        },
        {
          "at": 46373,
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
            ]
          ]
        },
        {
          "at": 46938,
          "redis": 0,
          "mysql": 4,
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
            ]
          ]
        },
        {
          "at": 49354,
          "redis": 0,
          "mysql": 5,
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
            "duration": 5510,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 69,
            "duration": 1839,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 292,
            "duration": 1395,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 359,
            "duration": 498,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2035,
            "duration": 2795,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 4832,
            "duration": 372,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 6378,
            "duration": 7723,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 6386,
            "duration": 7584,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 6466,
            "duration": 2216,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 6616,
            "duration": 163,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 6761,
            "duration": 6,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 8689,
            "duration": 3433,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 8895,
            "duration": 3157,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 8912,
            "duration": 3125,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 9148,
            "duration": 2883,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 12135,
            "duration": 461,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 34887,
            "duration": 112,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 46471892,
            "duration": 4860,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 46473800,
            "duration": 2916,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 46474200,
            "duration": 2412,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 46474427,
            "duration": 2153,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 46474565,
            "duration": 1971,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 46539286,
            "duration": 63,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 5338,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 42,
            "duration": 2476,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 148,
            "duration": 2287,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 176,
            "duration": 2246,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2525,
            "duration": 2087,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 4614,
            "duration": 107,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 6181,
            "duration": 9670,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 6187,
            "duration": 9493,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 6314,
            "duration": 2053,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 6413,
            "duration": 113,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 6443,
            "duration": 35,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 8400,
            "duration": 4648,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 8600,
            "duration": 4369,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 8663,
            "duration": 4296,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 8708,
            "duration": 4247,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 13063,
            "duration": 1256,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 40051,
            "duration": 27,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 46471717,
            "duration": 6063,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 46473597,
            "duration": 4023,
            "parent": 17,
            "kind": "client",
            "error": true
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 46473997,
            "duration": 3525,
            "parent": 18,
            "kind": "server",
            "error": true
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 46474285,
            "duration": 3162,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 46474786,
            "duration": 2592,
            "parent": 20,
            "error": true
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 46536089,
            "duration": 118,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 5258,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 56,
            "duration": 2461,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 167,
            "duration": 2278,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 182,
            "duration": 2252,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2527,
            "duration": 2076,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 4611,
            "duration": 87,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 6133,
            "duration": 10126,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 6191,
            "duration": 9305,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 6261,
            "duration": 2263,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 6441,
            "duration": 186,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 6610,
            "duration": 8,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 8533,
            "duration": 4847,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 8739,
            "duration": 4532,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 8751,
            "duration": 4512,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 8925,
            "duration": 4335,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 13395,
            "duration": 1210,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 42137,
            "duration": 19,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "payment",
            "operation": "rabbitmq.lab.checkout.requested.consume",
            "start": 695013,
            "duration": 424642,
            "parent": 16
          },
          {
            "service": "payment",
            "operation": "stripe_processor.create_payment_link",
            "start": 695150,
            "duration": 412814,
            "parent": 17
          },
          {
            "service": "payment",
            "operation": "order_grpc.update_order",
            "start": 1107985,
            "duration": 11560,
            "parent": 17
          },
          {
            "service": "payment",
            "operation": "orderpb.OrderService/UpdateOrder",
            "start": 1115864,
            "duration": 3667,
            "parent": 19,
            "kind": "client"
          },
          {
            "service": "order",
            "operation": "orderpb.OrderService/UpdateOrder",
            "start": 1117301,
            "duration": 2017,
            "parent": 20,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 46471765,
            "duration": 1794,
            "parent": 7
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 4977,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 27,
            "duration": 1350,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 126,
            "duration": 1198,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 134,
            "duration": 1177,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1491,
            "duration": 2789,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 4283,
            "duration": 280,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 5832,
            "duration": 9675,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 5862,
            "duration": 9525,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 5962,
            "duration": 2163,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 6122,
            "duration": 122,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 6130,
            "duration": 73,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 8141,
            "duration": 4262,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 8415,
            "duration": 3889,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 8453,
            "duration": 3842,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 8616,
            "duration": 3674,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 12419,
            "duration": 1562,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 42629,
            "duration": 19,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 46471432,
            "duration": 6339,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 46473279,
            "duration": 4474,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 46473667,
            "duration": 4036,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 46473937,
            "duration": 3738,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 46474472,
            "duration": 3197,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 46541107,
            "duration": 25,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 5000,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 24,
            "duration": 2104,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 148,
            "duration": 1924,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 158,
            "duration": 1907,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2205,
            "duration": 2066,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 4277,
            "duration": 146,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 5833,
            "duration": 7784,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 5867,
            "duration": 7527,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 5955,
            "duration": 2221,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 6110,
            "duration": 124,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 6120,
            "duration": 74,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 8184,
            "duration": 3029,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 8411,
            "duration": 2726,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 8423,
            "duration": 2675,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 8584,
            "duration": 2486,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 11222,
            "duration": 758,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 35767,
            "duration": 51,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 46471364,
            "duration": 6817,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 46473476,
            "duration": 4677,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 46473755,
            "duration": 4324,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 46473970,
            "duration": 4085,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 46474508,
            "duration": 3542,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 46540239,
            "duration": 36,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 2176,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 24,
            "duration": 1241,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 781,
            "duration": 433,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 820,
            "duration": 377,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1287,
            "duration": 171,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 1464,
            "duration": 207,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 2207,
            "duration": 8165,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 2234,
            "duration": 7981,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 2436,
            "duration": 268,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 2558,
            "duration": 39,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 2571,
            "duration": 11,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 2714,
            "duration": 4095,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 2925,
            "duration": 3806,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 2939,
            "duration": 3779,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 2950,
            "duration": 3765,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 6822,
            "duration": 1203,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 41836,
            "duration": 31,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 46466702,
            "duration": 5431,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 46468497,
            "duration": 3614,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 46468649,
            "duration": 3332,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 46468660,
            "duration": 3314,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 46468670,
            "duration": 3294,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 46536129,
            "duration": 27,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 1256,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 32,
            "duration": 1094,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 82,
            "duration": 969,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 91,
            "duration": 947,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1137,
            "duration": 99,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 1702,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 15,
            "duration": 1561,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 134,
            "duration": 1366,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 165,
            "duration": 1313,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1582,
            "duration": 93,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 897,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 53,
            "duration": 663,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 151,
            "duration": 386,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 169,
            "duration": 350,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 735,
            "duration": 147,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 1485,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 13,
            "duration": 1327,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 213,
            "duration": 1077,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 228,
            "duration": 1056,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1345,
            "duration": 129,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 1440,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 55,
            "duration": 1192,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 199,
            "duration": 961,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 205,
            "duration": 946,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1271,
            "duration": 137,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 1253,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 24,
            "duration": 828,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 219,
            "duration": 575,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 288,
            "duration": 488,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 867,
            "duration": 134,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 1372,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 45,
            "duration": 1187,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 414,
            "duration": 708,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 443,
            "duration": 653,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1248,
            "duration": 93,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 2505,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 105,
            "duration": 2278,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 501,
            "duration": 1835,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 532,
            "duration": 1791,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2393,
            "duration": 98,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 2465,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 69,
            "duration": 2280,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 505,
            "duration": 1745,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 521,
            "duration": 1714,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2357,
            "duration": 97,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 2214,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 56,
            "duration": 1994,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 409,
            "duration": 1282,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 439,
            "duration": 1101,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2071,
            "duration": 110,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 700,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 40,
            "duration": 603,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 218,
            "duration": 354,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 242,
            "duration": 312,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 648,
            "duration": 42,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 1372,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 32,
            "duration": 1214,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 197,
            "duration": 935,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 216,
            "duration": 906,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1254,
            "duration": 109,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 711,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 18,
            "duration": 542,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 157,
            "duration": 338,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 173,
            "duration": 311,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 568,
            "duration": 129,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 703,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 12,
            "duration": 541,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 150,
            "duration": 344,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 168,
            "duration": 308,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 561,
            "duration": 134,
            "parent": 0
          }
        ]
      ],
      "orderTraces": [
        [
          {
            "kind": "release",
            "at": 46541207,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 2934,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 13,
                "duration": 2914,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 589,
                "duration": 2275,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 664,
                "duration": 2178,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 714,
                "duration": 2117,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 48538054,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 689,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 6,
                "duration": 678,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 117,
                "duration": 523,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 130,
                "duration": 502,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 154,
                "duration": 472,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 46536749,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 3490,
                "parent": null,
                "error": true
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 15,
                "duration": 3409,
                "parent": 0,
                "kind": "client",
                "error": true
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 258,
                "duration": 2996,
                "parent": 1,
                "kind": "server",
                "error": true
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 314,
                "duration": 2509,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 352,
                "duration": 2325,
                "parent": 3,
                "error": true
              }
            ]
          },
          {
            "kind": "release",
            "at": 48535789,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 1482,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 14,
                "duration": 1459,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 179,
                "duration": 1236,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 207,
                "duration": 1189,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 248,
                "duration": 1121,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "webhook",
            "at": 45620459,
            "spans": [
              {
                "service": "payment",
                "operation": "POST /api/webhook",
                "start": 0,
                "duration": 2391,
                "parent": null,
                "kind": "server"
              },
              {
                "service": "payment",
                "operation": "rabbitmq.order.paid.publish",
                "start": 1707,
                "duration": 528,
                "parent": 0,
                "kind": "producer"
              },
              {
                "service": "order",
                "operation": "rabbitmq.order.paid.consume",
                "start": 6709,
                "duration": 13597,
                "parent": 1
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 11827,
                "duration": 8274,
                "parent": 2,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 13162,
                "duration": 6293,
                "parent": 3,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 14507,
                "duration": 4796,
                "parent": 4
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 14976,
                "duration": 4179,
                "parent": 5
              }
            ]
          },
          {
            "kind": "confirm",
            "at": 46544887,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.confirm",
                "start": 0,
                "duration": 670,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 6,
                "duration": 659,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 91,
                "duration": 524,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 102,
                "duration": 506,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 112,
                "duration": 492,
                "parent": 3
              }
            ]
          },
          {
            "kind": "confirm",
            "at": 48539211,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.confirm",
                "start": 0,
                "duration": 1180,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 7,
                "duration": 1160,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 135,
                "duration": 904,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 146,
                "duration": 872,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 160,
                "duration": 836,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 46540251,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 951,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 12,
                "duration": 926,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 241,
                "duration": 623,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 269,
                "duration": 575,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 295,
                "duration": 534,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 48537275,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 775,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 9,
                "duration": 736,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 79,
                "duration": 598,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 94,
                "duration": 548,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 104,
                "duration": 531,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 46544144,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 741,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 7,
                "duration": 728,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 117,
                "duration": 535,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 139,
                "duration": 501,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 160,
                "duration": 472,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 48538745,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 464,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 4,
                "duration": 456,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 56,
                "duration": 369,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 64,
                "duration": 352,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 77,
                "duration": 337,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 46545560,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 716,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 5,
                "duration": 705,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 88,
                "duration": 589,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 96,
                "duration": 576,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 106,
                "duration": 562,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 48540399,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 552,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 9,
                "duration": 539,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 86,
                "duration": 425,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 100,
                "duration": 401,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 113,
                "duration": 380,
                "parent": 3
              }
            ]
          }
        ]
      ]
    }
  ]
};
