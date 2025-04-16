# Project Estimation

Date: 16/04/2025

Version: V1

# Estimation approach

Consider the GeoControl project as described in the swagger, assume that you are going to develop the project INDEPENDENT of the deadlines of the course, and from scratch

# Estimate by size

###

|                                                                                                         | Estimate |
| ------------------------------------------------------------------------------------------------------- | -------- |
| NC = Estimated number of classes to be developed                                                        |   9       |
| A = Estimated average size per class, in LOC                                                            |      100    |
| S = Estimated size of project, in LOC (= NC \* A)                                                       |      900    |
| E = Estimated effort, in person hours (here use productivity 10 LOC per person hour)                    |      90    |
| C = Estimated cost, in euro (here use 1 person hour cost = 30 euro)                                     |  2700        |
| Estimated calendar time, in calendar weeks (Assume team of 4 people, 8 hours per day, 5 days per week ) |    0,5625      |

# Estimate by product decomposition

###

| component name       | Estimated effort (person hours) |
| -------------------- | ------------------------------- |
| requirement document |                 80                |
| design document      |              15                   |
| code                 |      150                           |
| unit tests           |          20                       |
| api tests            |           90                      |
| management documents |                 8                |

# Estimate by activity decomposition

###

| Activity name | Estimated effort (person hours) |
| ------------- | ------------------------------- |
|      Requirements Documents         |     80                            |
| Design documents                          | 15                              |
| Management documents                      | 8                               |
| Implementazione token per ruoli utente    | 8                               |
| Implementazione API utente                | 16                              |
| Implementazione API network               | 12                              |
| Implementazione API gateway               | 12                              |
| Implementazione API sensor                | 8                               |
| Implementazione API misurazioni           | 10                              |
| Implementazione test utente               | 12                              |
| Implementazione test network              | 10                              |
| Implementazione test gateway              | 10                              |
| Implementazione test sensor               | 8                               |
| Implementazione test misurazioni          | 10                              |
| Revisione del codice                      | 20                              |
| Rimpiazzare SQLLite con MySQL             | 10                              |
| Containerizzazione backend                | 20                              |
| Creazione file Docker                     | 20                              |

###

Insert here Gantt chart with above activities

# Summary

Report here the results of the three estimation approaches. The estimates may differ. Discuss here the possible reasons for the difference

|                                    | Estimated effort | Estimated duration |
| ---------------------------------- | ---------------- | ------------------ |
| estimate by size                   |     90             |100
| estimate by product decomposition  |         363         |400
| estimate by activity decomposition |     305             |330

The possible differences between the estimates may not be well accurate because they are based on the number of lines of code and do not take into account the difficulties and complexities of implementation.
