---
name: " API returns 500 SYSTEM_ERROR on POST /v1/qa/test2”
about: Create a report to help us improve
title: ' "POST /v1/qa/test2 returns 500 SYSTEM_ERROR"'
labels: ' bug, backend, api'
assignees: ' Edwin Romero '

---

### Environment
URL: < https://echo-serv.tbxnet.com/v1/qa/test2">
Stage: <QA>

<https://drive.google.com/file/d/1wmVGD5Z2ClIY8laMp13zw8yDS9EED9Zw/view?usp=sharing>

### Logs
{
  "code": "SYS-ERR",
  "message": "An Error",
  "details": "SYSTEM_ERROR",
  "status": 500
}

### Network Requests
curl -L -X POST 'https://echo-serv.tbxnet.com/v1/qa/test2' \
-H 'accept: application/json' \
-H 'Content-Type: application/json'

Response 

{
  "code": "SYS-ERR",
  "message": "An Error",
  "details": "SYSTEM_ERROR",
  "status": 500
}


### Browser Metadata
| Field      | Value         |
|------------|---------------|
| Browser    | Chrome        |
| Version    | 143.0.7499.170|
| Dimensions | 1440x887      |
| ...        | ...           |

### Device Metadata
| Field      | Value         |
|------------|---------------|
| Device     | Asus Vivobook |
| Dimensions | 1440x887      |
| ...        | ...           |

### User Data
| Field      | Value                                                         |
|------------|---------------------------------------------------------------|
| Id         | 1Vm7Va                                                        |
| Local Time | Thu Ene 06 2026 16:11:04 GMT-0700 (Bogota Standard Time)    |
| ...        | ...                                                           |

### Custom Data
| Field      | Value         |
|------------|---------------|
|Endpoint    | /v1/qa/test2  |


