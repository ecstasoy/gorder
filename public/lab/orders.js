globalThis.orderRecording = {
  "revision": "fb97455d3055fac9e3442a2d9787c3157fcb3d8c",
  "modified": true,
  "runs": [
    {
      "capturedAt": "2026-12-25T14:23:42.707Z",
      "settings": {
        "stock": 5,
        "quantity": 2,
        "seconds": 12
      },
      "reply": 34,
      "errno": 0,
      "events": [
        {
          "at": 107,
          "status": "pending",
          "hold": "held",
          "available": 3
        },
        {
          "at": 272,
          "status": "paid",
          "hold": "confirmed",
          "available": 3
        }
      ],
      "spans": [
        {
          "service": "order",
          "operation": "POST /api/customer/:customer_id/orders",
          "start": 0,
          "duration": 15446,
          "parent": null,
          "kind": "server"
        },
        {
          "service": "order",
          "operation": "order.intake",
          "start": 518,
          "duration": 14887,
          "parent": 0
        },
        {
          "service": "order",
          "operation": "stockpb.StockService/GetItems",
          "start": 4333,
          "duration": 6054,
          "parent": 1,
          "kind": "client"
        },
        {
          "service": "stock",
          "operation": "stockpb.StockService/GetItems",
          "start": 7513,
          "duration": 2339,
          "parent": 2,
          "kind": "server"
        },
        {
          "service": "stock",
          "operation": "grpc.GetItems",
          "start": 9329,
          "duration": 364,
          "parent": 3
        },
        {
          "service": "order",
          "operation": "stockpb.StockService/Reserve",
          "start": 10423,
          "duration": 2628,
          "parent": 1,
          "kind": "client"
        },
        {
          "service": "stock",
          "operation": "stockpb.StockService/Reserve",
          "start": 10550,
          "duration": 2425,
          "parent": 5,
          "kind": "server"
        },
        {
          "service": "stock",
          "operation": "grpc.Reserve",
          "start": 10599,
          "duration": 2358,
          "parent": 6
        },
        {
          "service": "stock",
          "operation": "mysql.stock.reserve",
          "start": 10982,
          "duration": 1961,
          "parent": 7
        },
        {
          "service": "order",
          "operation": "mongodb.orders.insert",
          "start": 13075,
          "duration": 562,
          "parent": 1
        },
        {
          "service": "order",
          "operation": "rabbitmq.order.created.publish",
          "start": 156516,
          "duration": 70,
          "parent": 1,
          "kind": "producer"
        }
      ],
      "paymentSpans": [
        {
          "service": "order",
          "operation": "rabbitmq.order.paid.consume",
          "start": 0,
          "duration": 3691,
          "parent": null
        },
        {
          "service": "order",
          "operation": "stockpb.StockService/Confirm",
          "start": 2430,
          "duration": 1211,
          "parent": 0,
          "kind": "client"
        },
        {
          "service": "stock",
          "operation": "stockpb.StockService/Confirm",
          "start": 2644,
          "duration": 922,
          "parent": 1,
          "kind": "server"
        },
        {
          "service": "stock",
          "operation": "grpc.Confirm",
          "start": 2707,
          "duration": 841,
          "parent": 2
        },
        {
          "service": "stock",
          "operation": "mysql.stock.confirm",
          "start": 2746,
          "duration": 788,
          "parent": 3
        }
      ]
    },
    {
      "capturedAt": "2026-12-25T14:23:45.080Z",
      "settings": {
        "stock": 5,
        "quantity": 2,
        "seconds": 12
      },
      "reply": 5,
      "errno": 0,
      "events": [
        {
          "at": 64,
          "status": "pending",
          "hold": "held",
          "available": 3
        },
        {
          "at": 12766,
          "status": "cancelled",
          "hold": "released",
          "available": 5
        }
      ],
      "spans": [
        {
          "service": "order",
          "operation": "POST /api/customer/:customer_id/orders",
          "start": 0,
          "duration": 3461,
          "parent": null,
          "kind": "server"
        },
        {
          "service": "order",
          "operation": "order.intake",
          "start": 55,
          "duration": 3379,
          "parent": 0
        },
        {
          "service": "order",
          "operation": "stockpb.StockService/GetItems",
          "start": 74,
          "duration": 521,
          "parent": 1,
          "kind": "client"
        },
        {
          "service": "stock",
          "operation": "stockpb.StockService/GetItems",
          "start": 324,
          "duration": 172,
          "parent": 2,
          "kind": "server"
        },
        {
          "service": "stock",
          "operation": "grpc.GetItems",
          "start": 415,
          "duration": 39,
          "parent": 3
        },
        {
          "service": "order",
          "operation": "stockpb.StockService/Reserve",
          "start": 611,
          "duration": 1238,
          "parent": 1,
          "kind": "client"
        },
        {
          "service": "stock",
          "operation": "stockpb.StockService/Reserve",
          "start": 685,
          "duration": 1091,
          "parent": 5,
          "kind": "server"
        },
        {
          "service": "stock",
          "operation": "grpc.Reserve",
          "start": 701,
          "duration": 1058,
          "parent": 6
        },
        {
          "service": "stock",
          "operation": "mysql.stock.reserve",
          "start": 755,
          "duration": 993,
          "parent": 7
        },
        {
          "service": "order",
          "operation": "mongodb.orders.insert",
          "start": 1867,
          "duration": 390,
          "parent": 1
        },
        {
          "service": "order",
          "operation": "rabbitmq.order.created.publish",
          "start": 300597,
          "duration": 102,
          "parent": 1,
          "kind": "producer"
        },
        {
          "service": "order",
          "operation": "rabbitmq.order.payment.timeout.consume",
          "start": 12306963,
          "duration": 5435,
          "parent": 1
        },
        {
          "service": "order",
          "operation": "stockpb.StockService/Release",
          "start": 12309723,
          "duration": 2627,
          "parent": 11,
          "kind": "client"
        },
        {
          "service": "stock",
          "operation": "stockpb.StockService/Release",
          "start": 12310228,
          "duration": 2016,
          "parent": 12,
          "kind": "server"
        },
        {
          "service": "stock",
          "operation": "grpc.Release",
          "start": 12310466,
          "duration": 1708,
          "parent": 13
        },
        {
          "service": "stock",
          "operation": "mysql.stock.release",
          "start": 12310539,
          "duration": 1610,
          "parent": 14
        },
        {
          "service": "order",
          "operation": "rabbitmq.order.cancelled.publish",
          "start": 12800711,
          "duration": 68,
          "parent": 11,
          "kind": "producer"
        }
      ]
    },
    {
      "capturedAt": "2026-12-25T14:24:00.065Z",
      "settings": {
        "stock": 5,
        "quantity": 6,
        "seconds": 12
      },
      "reply": 4,
      "errno": 1,
      "events": [
        {
          "at": 396,
          "status": "rejected",
          "hold": null,
          "available": 5
        }
      ],
      "spans": [
        {
          "service": "order",
          "operation": "POST /api/customer/:customer_id/orders",
          "start": 0,
          "duration": 2593,
          "parent": null,
          "kind": "server"
        },
        {
          "service": "order",
          "operation": "order.intake",
          "start": 66,
          "duration": 2462,
          "parent": 0
        },
        {
          "service": "order",
          "operation": "stockpb.StockService/GetItems",
          "start": 89,
          "duration": 577,
          "parent": 1,
          "kind": "client"
        },
        {
          "service": "stock",
          "operation": "stockpb.StockService/GetItems",
          "start": 374,
          "duration": 160,
          "parent": 2,
          "kind": "server"
        },
        {
          "service": "stock",
          "operation": "grpc.GetItems",
          "start": 437,
          "duration": 57,
          "parent": 3
        },
        {
          "service": "order",
          "operation": "stockpb.StockService/Reserve",
          "start": 701,
          "duration": 1667,
          "parent": 1,
          "kind": "client",
          "error": true
        },
        {
          "service": "stock",
          "operation": "stockpb.StockService/Reserve",
          "start": 830,
          "duration": 1439,
          "parent": 5,
          "kind": "server",
          "error": true
        },
        {
          "service": "stock",
          "operation": "grpc.Reserve",
          "start": 870,
          "duration": 1131,
          "parent": 6
        },
        {
          "service": "stock",
          "operation": "mysql.stock.reserve",
          "start": 1065,
          "duration": 853,
          "parent": 7
        }
      ]
    }
  ]
};
