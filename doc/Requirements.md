# Requirements Document - GeoControl

Date:

Version: V1 - description of Geocontrol as described in the swagger

| Version number | Change |
| :------------: | :----: |
|                |        |

## Contents

- [Requirements Document - GeoControl](#requirements-document---geocontrol)
- [Contents](#contents)
- [Informal description](#informal-description)
- [Business model](#business-model)
- [Stakeholders](#stakeholders)
- [Context Diagram and interfaces](#context-diagram-and-interfaces)
  - [Context Diagram](#context-diagram)
  - [Interfaces](#interfaces)
- [Stories and personas](#stories-and-personas)
- [Functional and non functional requirements](#functional-and-non-functional-requirements)
  - [Functional Requirements](#functional-requirements)
  - [Non Functional Requirements](#non-functional-requirements)
- [Use case diagram and use cases](#use-case-diagram-and-use-cases)
  - [Use case diagram](#use-case-diagram)
    - [Use case 1, UC1](#use-case-1-uc1)
      - [Scenario 1.1](#scenario-11)
      - [Scenario 1.2](#scenario-12)
      - [Scenario 1.x](#scenario-1x)
    - [Use case 2.1, UC2.1](#use-case-21-uc21)
      - [Scenario 2.1.1](#scenario-211)
      - [Scenario 2.1.2](#scenario-212)
    - [Use case 2.2, UC2.2](#use-case-22-uc22)
      - [Scenario 2.2.1](#scenario-221)
      - [Scenario 2.2.2](#scenario-222)
    - [Use case 2.3, UC2.3](#use-case-23-uc23)
      - [Scenario 2.3.1](#scenario-231)
      - [Scenario 2.3.2](#scenario-232)
    - [Use case 2.4, UC2.4](#use-case-24-uc24)
      - [Scenario 2.4.1](#scenario-241)
      - [Scenario 2.4.2](#scenario-242)
    - [Use case 2.5, UC2.5](#use-case-25-uc25)
      - [Scenario 2.5.1](#scenario-251)
      - [Scenario 2.5.2](#scenario-252)
    - [Use case 3.1, UC3.1](#use-case-31-uc31)
      - [Scenario 3.1.1](#scenario-311)
      - [Scenario 3.1.2](#scenario-312)
    - [Use case 3.2, UC3.2](#use-case-32-uc32)
      - [Scenario 3.2.1](#scenario-321)
      - [Scenario 3.2.2](#scenario-322)
    - [Use case 3.3, UC3.3](#use-case-33-uc33)
      - [Scenario 3.3.1](#scenario-331)
      - [Scenario 3.3.2](#scenario-332)
    - [Use case 3.4, UC3.4](#use-case-34-uc34)
      - [Scenario 3.4.1](#scenario-341)
      - [Scenario 3.4.2](#scenario-342)
    - [Use case 3.5, UC3.5](#use-case-35-uc35)
      - [Scenario 3.5.1](#scenario-351)
      - [Scenario 3.5.2](#scenario-352)
    - [Use case 4.1, UC4.1](#use-case-41-uc41)
      - [Scenario 4.1.1](#scenario-411)
      - [Scenario 4.1.2](#scenario-412)
    - [Use case 4.2, UC4.2](#use-case-42-uc42)
      - [Scenario 4.2.1](#scenario-421)
      - [Scenario 4.2.2](#scenario-422)
    - [Use case 4.3, UC4.3](#use-case-43-uc43)
      - [Scenario 4.3.1](#scenario-431)
      - [Scenario 4.3.2](#scenario-432)
    - [Use case 4.4, UC4.4](#use-case-44-uc44)
      - [Scenario 4.4.1](#scenario-441)
      - [Scenario 4.4.2](#scenario-442)
    - [Use case 4.5, UC4.5](#use-case-45-uc45)
      - [Scenario 4.5.1](#scenario-451)
      - [Scenario 4.5.2](#scenario-452)
    - [Use case 5.1, UC5.1](#use-case-51-uc51)
      - [Scenario 5.1.1](#scenario-511)
      - [Scenario 5.1.2](#scenario-512)
    - [Use case 5.2, UC5.2](#use-case-52-uc52)
      - [Scenario 5.2.1](#scenario-521)
      - [Scenario 5.2.2](#scenario-522)
    - [Use case 5.3, UC5.3](#use-case-53-uc53)
      - [Scenario 5.3.1](#scenario-531)
      - [Scenario 5.3.2](#scenario-532)
    - [Use case 5.4, UC5.4](#use-case-54-uc54)
      - [Scenario 5.4.1](#scenario-541)
      - [Scenario 5.4.2](#scenario-542)
    - [Use case 5.5, UC5.5](#use-case-55-uc55)
      - [Scenario 5.5.1](#scenario-551)
      - [Scenario 5.5.2](#scenario-552)
    - [Use case 6.1, UC6.1](#use-case-61-uc61)
      - [Scenario 6.1.1](#scenario-611)
      - [Scenario 6.1.2](#scenario-612)
    - [Use case 6.2, UC6.2](#use-case-62-uc62)
      - [Scenario 6.2.1](#scenario-621)
      - [Scenario 6.2.2](#scenario-622)
    - [Use case 6.3, UC6.3](#use-case-63-uc63)
      - [Scenario 6.3.1](#scenario-631)
      - [Scenario 6.3.2](#scenario-632)
    - [Use case 6.4, UC6.4](#use-case-64-uc64)
      - [Scenario 6.4.1](#scenario-641)
      - [Scenario 6.4.2](#scenario-642)
    - [Use case 6.5, UC6.5](#use-case-65-uc65)
      - [Scenario 6.5.1](#scenario-651)
      - [Scenario 6.5.2](#scenario-652)
    - [Use case 6.6, UC6.6](#use-case-66-uc66)
      - [Scenario 6.6.1](#scenario-661)
      - [Scenario 6.6.2](#scenario-662)
    - [Use case 6.7, UC6.7](#use-case-67-uc67)
      - [Scenario 6.7.1](#scenario-671)
      - [Scenario 6.7.2](#scenario-672)
- [Glossary](#glossary)
- [System Design](#system-design)
- [Deployment Diagram](#deployment-diagram)

## Informal description

GeoControl is a software system designed for monitoring physical and environmental variables in various contexts: from hydrogeological analyses of mountain areas to the surveillance of historical buildings, and even the control of internal parameters (such as temperature or lighting) in residential or working environments.

## Business Model

## Stakeholders

| Stakeholder name | Description |
| :--------------: | :---------: |
| Stakeholder x..  |             |

## Context Diagram and interfaces

### Context Diagram

\<Define here Context diagram using UML use case diagram>

\<actors are a subset of stakeholders>

### Interfaces

\<describe here each interface in the context diagram>

|   Actor   | Logical Interface | Physical Interface |
| :-------: | :---------------: | :----------------: |
| Actor x.. |                   |                    |

## Stories and personas

\<A Persona is a realistic impersonation of an actor. Define here a few personas and describe in plain text how a persona interacts with the system>

\<Persona is-an-instance-of actor>

\<stories will be formalized later as scenarios in use cases>

## Functional and non functional requirements

### Functional Requirements

\<In the form DO SOMETHING, or VERB NOUN, describe high level capabilities of the system>

\<they match to high level use cases>

|  ID   | Description |
| :---: | :---------: |
|  FR1  |             |
|  FR2  |             |
| FRx.. |             |

### Non Functional Requirements

\<Describe constraints on functional requirements>

|   ID    | Type (efficiency, reliability, ..) | Description | Refers to |
| :-----: | :--------------------------------: | :---------: | :-------: |
|  NFR1   |                                    |             |           |
|  NFR2   |                                    |             |           |
|  NFR3   |                                    |             |           |
| NFRx .. |                                    |             |           |

## Use case diagram and use cases

### Use case diagram

\<define here UML Use case diagram UCD summarizing all use cases, and their relationships>

\<next describe here each use case in the UCD>

#### Use case 1, UC1

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 1.1

\<describe here scenarios instances of UC1>

\<a scenario is a sequence of steps that corresponds to a particular execution of one use case>

\<a scenario is a more formal description of a story>

\<only relevant scenarios should be described>

|  Scenario 1.1  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#      |                                Description                                 |
|       1        |                                                                            |
|       2        |                                                                            |
|      ...       |                                                                            |

###### Scenario 1.2

###### Scenario 1.x

...

#### Use case 2.1, UC2.1

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 2.1.1

|  Scenario 2.1.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          |                                                                            |
|       2          |                                                                            |
|      ...         |                                                                            |

##### Scenario 2.1.2

|  Scenario 2.1.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          |                                                                            |
|       2          |                                                                            |
|      ...         |                                                                            |

---

#### Use case 2.2, UC2.2

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 2.2.1

|  Scenario 2.2.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          | \<Step description>                                                      |
|       2          | \<Step description>                                                      |

##### Scenario 2.2.2

|  Scenario 2.2.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          | \<Step description>                                                      |
|       2          | \<Step description>                                                      |

---

#### Use case 2.3, UC2.3

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 2.3.1

|  Scenario 2.3.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          |                                                                            |
|       2          |                                                                            |
|      ...         |                                                                            |

##### Scenario 2.3.2

|  Scenario 2.3.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          |                                                                            |
|       2          |                                                                            |
|      ...         |                                                                            |

---

#### Use case 2.4, UC2.4

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 2.4.1

|  Scenario 2.4.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          |                                                                            |
|       2          |                                                                            |
|      ...         |                                                                            |

##### Scenario 2.4.2

|  Scenario 2.4.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          |                                                                            |
|       2          |                                                                            |
|      ...         |                                                                            |

---

#### Use case 2.5, UC2.5

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 2.5.1

|  Scenario 2.5.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          |                                                                            |
|       2          |                                                                            |
|      ...         |                                                                            |

##### Scenario 2.5.2

|  Scenario 2.5.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          |                                                                            |
|       2          |                                                                            |
|      ...         |                                                                            |

---

#### Use case 3.1, UC3.1

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 3.1.1

|  Scenario 3.1.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          |                                                                            |
|       2          |                                                                            |
|      ...         |                                                                            |

##### Scenario 3.1.2

|  Scenario 3.1.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          |                                                                            |
|       2          |                                                                            |
|      ...         |                                                                            |

---

#### Use case 3.2, UC3.2

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 3.2.1

|  Scenario 3.2.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          |                                                                            |
|       2          |                                                                            |
|      ...         |                                                                            |

##### Scenario 3.2.2

|  Scenario 3.2.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          |                                                                            |
|       2          |                                                                            |
|      ...         |                                                                            |

---

#### Use case 3.3, UC3.3

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 3.3.1

|  Scenario 3.3.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          |                                                                            |
|       2          |                                                                            |
|      ...         |                                                                            |

##### Scenario 3.3.2

|  Scenario 3.3.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          |                                                                            |
|       2          |                                                                            |
|      ...         |                                                                            |

---

#### Use case 3.4, UC3.4

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 3.4.1

|  Scenario 3.4.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          |                                                                            |
|       2          |                                                                            |
|      ...         |                                                                            |

##### Scenario 3.4.2

|  Scenario 3.4.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          |                                                                            |
|       2          |                                                                            |
|      ...         |                                                                            |

---

#### Use case 3.5, UC3.5

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 3.5.1

|  Scenario 3.5.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          |                                                                            |
|       2          |                                                                            |
|      ...         |                                                                            |

##### Scenario 3.5.2

|  Scenario 3.5.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          |                                                                            |
|       2          |                                                                            |
|      ...         |                                                                            |

---

#### Use case 4.1, UC4.1 Creazione gateway data una network

| Actors Involved  |    Utente                                                                  |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | L'utente è autenticato nel sistema
|| L'utente ha ruolo di Admin o Operator |
|  Post condition  |  L'utente aggiunge con successo un nuovo gateway nel sistema  |
| Nominal Scenario |         Scenario 4.1.1         |
|     Variants     |                                          |
|    Exceptions    |                        Scenario 4.1.2                      |

##### Scenario 4.1.1

|  Scenario 4.1.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | L'utente è autenticati nel sistema |
|| L'utente ha ruolo di Admin o Operator
| Post condition   |  L'utente aggiunge con successo un nuovo gateway nel sistema   |
|     Step#        |                                Description                                 |
|       1          |    L'utente chiede di registrare un nuovo gateway                                                                        |
|       2          |    L'utente inserisce la network a cui assegnare il gateway                                                                         |
|      3         |     L'utente inserisce i dati richiesti                                                                       |
|      4      |     Il sistema controlla che i dati inseriti siano corretti                                                                  |
|      5      |     Il sistema crea un nuovo gateway associato a quella network                                                                |
|      6      |     Il sistema notifica la creazione del nuovo gateway                                                       |

##### Scenario 4.1.2

|  Scenario 4.1.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | L'utente è autenticati nel sistema |
|| L'utente ha ruolo di Admin o Operator
| Post condition   |  L'utente non aggiunge un nuovo gateway nel sistema e viene mostrato un messaggio d'errore  |
|     Step#        |                                Description                                 |
|       1          |    L'utente chiede di registrare un nuovo gateway                                                                        |
|       2          |    L'utente inserisce la network a cui assegnare il gateway                                                                         |
|      3         |     L'utente inserisce i dati richiesti                                                                       |
|      4      |     Il sistema controlla che i dati inseriti siano corretti                                                                  |
|      5      |     Il sistema rileva un errore nei dati inseriti (MAC già esistente, Network non trovata)                                                              |
|      6      |     Il sistema notifica un errore con la spiegazione del problema                                                      |

---

#### Use case 4.2, UC4.2 Eliminazione gateway

| Actors Involved  |                                                              Utente        |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | L'utente è autenticato nel sistema
|| L'utente ha ruolo di Admin o Operator |
||Deve esistere almeno un gateway|
|  Post condition  |  gateway rimosso dal sistema |
| Nominal Scenario |         Scenario 4.2.1         |
|     Variants     |                           Scenario 4.2.2, Scenario 4.2.3               |
|    Exceptions    |                     4.2.4                        |

##### Scenario 4.2.1

|  Scenario 4.2.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | L'utente è autenticato nel sistema |
||L'utente ha ruolo di Admin o Operator|
||Deve esistere almeno un gateway a cui deve essere associato almeno un sensore|
| Post condition   |  gateway rimosso dal sistema  |
|     Step#        |                                Description                                 |
|       1          |      L'utente seleziona la network da cui scegliere il gateway da rimuovere                                                                      |
|       2          |            L'utente sceglie tra i gateway, della network selezionata, quale eliminare                                                              |
|      3         |          L'utente chiede di eliminare il gateway selezionato, con l'opzione di eliminare i sensori associati al gateway stesso                                                                  |
|      4         |          Il sistema mostra un avviso di conferma contenente la lista di tutti i sensori associati al gateway da eliminare                                                                |
|      5        |          L'utente conferma l'operazione                                                             |
|      6         |         Il sistema elimina il gateway e i relativi sensori dal sistema               |
|      7         |         Il sistema notifica l'utente dell'avvenuta eliminazione                                                                |

##### Scenario 4.2.2

|  Scenario 4.2.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | L'utente è autenticato nel sistema |
||L'utente ha ruolo di Admin o Operator|
||Deve esistere almeno un gateway a cui deve essere associato almeno un sensore|
| Post condition   |  gateway rimosso dal sistema, sensori dissociati dal gateway  |
|     Step#        |                                Description                                 |
|       1          |      L'utente seleziona la network da cui scegliere il gateway da rimuovere                                                                      |
|       2          |            L'utente sceglie tra i gateway, della network selezionata, quale eliminare                                                              |
|      3         |          L'utente chiede di eliminare il gateway selezionato, con l'opzione di dissociare i sensori che rimarrano senza gateway associato                                                                  |
|      4         |          Il sistema mostra un avviso di conferma contenente la lista di tutti i sensori associati al gateway da eliminare                                                                |
|      5        |          L'utente conferma l'operazione                                                             |
|      6         |         Il sistema elimina il gateway dal sistema e il relativo riferimento dai sensori                |
|      7         |         Il sistema notifica l'utente dell'avvenuta eliminazione                                                                |

##### Scenario 4.2.3

|  Scenario 4.2.3  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | L'utente è autenticato nel sistema |
||L'utente ha ruolo di Admin o Operator|
||Deve esistere almeno un gateway e non deve avere sensori associati|
| Post condition   |  gateway rimosso dal sistema, sensori dissociati dal gateway  |
|     Step#        |                                Description                                 |
|       1          |      L'utente seleziona la network da cui scegliere il gateway da rimuovere                                                                      |
|       2          |            L'utente sceglie tra i gateway, della network selezionata, quale eliminare                                                              |
|      3         |          L'utente chiede di eliminare il gateway selezionato                                                                 |
|      4         |          Il sistema mostra un avviso di conferma                                                              |
|      5        |          L'utente conferma l'operazione                                                             |
|      6         |         Il sistema elimina il gateway dal sistema                |
|      7         |         Il sistema notifica l'utente dell'avvenuta eliminazione                                                                |
##### Scenario 4.2.4

|  Scenario 4.2.4  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | L'utente è autenticato nel sistema |
||L'utente ha ruolo di Admin o Operator|
||Deve esistere almeno un gateway a cui deve essere associato almeno un sensore|
| Post condition   |  Mostrato messaggio d'errore  |
|     Step#        |                                Description                                 |
|       1          |      L'utente seleziona la network da cui scegliere il gateway da rimuovere                                                                      |
|       2          |            L'utente inserisce il MAC del gateway da eliminare                                                              |
|      3        |          Il sistema non riesce a trovare la network o il gateway da eliminare                                                              |
|      4         |          Il sistema mostra un messaggio di errore con la descrizione del problema                                                     |

---


#### Use case 4.3, UC4.3 Modifica gateway

| Actors Involved  |        Utente                                                              |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | L'utente è autenticato nel sistema
|| L'utente ha ruolo di Admin o Operator |
||Deve esistere almeno un gateway|
|  Post condition  |  gateway modificato |
| Nominal Scenario |         Scenario 4.3.1         |
|     Variants     |                                          |
|    Exceptions    |                        Scenario 4.3.2                      |

##### Scenario 4.3.1

|  Scenario 4.3.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | L'utente è autenticato nel sistema |
||L'utente ha ruolo di Admin o Operator|
||Deve esistere almeno un gateway|
| Post condition   |  gateway modificato con successo  |
|     Step#        |                                Description                                 |
|       1          |      L'utente seleziona la network da cui scegliere il gateway da modificare                                                                      |
|       2          |            L'utente sceglie tra i gateway, della network selezionata, quale modificare                                                              |
|      3         |          L'utente inserisce i dati modificati                                                               |
|      4         |          Il sistema contorlla che i dati inseriti siano corretti                                                              |                                                           |
|      5         |         Il sistema aggiorna il gateway               |
|      6         |         Il sistema notifica l'utente dell'avvenuta modifica del gateway                                                                |

##### Scenario 4.3.2

|  Scenario 4.3.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | L'utente è autenticato nel sistema |
||L'utente ha ruolo di Admin o Operator|
||Deve esistere almeno un gateway|
| Post condition   | L'utente non modifica il gateway e viene mostrato un messaggio d'errore     |
|     Step#        |                                Description                                 |
|       1          |      L'utente seleziona la network da cui scegliere il gateway da modificare                                                                      |
|       2          |            L'utente sceglie tra i gateway, della network selezionata, quale modificare                                                              |
|      3         |          L'utente inserisce i dati modificati                                                               |
|      4         |          Il sistema contorlla che i dati inseriti siano corretti                                                              |                                                           |
|      5         |          Il sistema rileva un errore nei dati inseriti (MAC già in uso,network non trovata, gateway non trovato)               |
|      6         |         Il sistema mostra un errorre con la descrizione del problema                                                                |

---

#### Use case 4.4, UC4.4 Visualizzazione gateway

| Actors Involved  |            Utente                                                          |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | L'Utente è autenticato nel sistema |
||L'utente ha ruolo di Admin,Operator o Viewer|
|  Post condition  |  Visualizzazione dati gateway  |
| Nominal Scenario |         Scenario 4.4.1 |
|     Variants     |                                            |
|    Exceptions    |                 Scenario       4.4.2                        |

##### Scenario 4.4.1

|  Scenario 4.4.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | L'utente è autenticato nel sistema |
||L'utente ha ruolo di Admin,Operator,Viewer|
| Post condition   |  Visualizzazione dati gateway   |
|     Step#        |                                Description                                 |
|       1          |        L'utente inserisce il codice della network a cui appartiene il gateway da visualizzare                                                                    |
|       2          |    L'utente inserisce il MAC del gateway da visualizzare                                                                        |
|      3         |    Il sistema controlla l'esistenza della network e del relativo gateway                                                                        |
|      4         |    Il sistema mostra i dati del relativo gateway con anche i relativi  sensori associati                                                                   |

##### Scenario 4.4.2

|  Scenario 4.4.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | L'utente è autenticato nel sistema |
||L'utente ha ruolo di Admin,Operator,Viewer|
| Post condition   |  Messaggio errore   |
|     Step#        |                                Description                                 |
|       1          |        L'utente inserisce il codice della network a cui appartiene il gateway da visualizzare                                                                    |
|       2          |    L'utente inserisce il MAC del gateway da visualizzare                                                                        |
|      3         |    Il sistema controlla l'esistenza della network e del relativo gateway                                                                        |
|      4         |    Il sistema rileva che il network inserito oppure il gateway inserito non esistono                                                                   |
|      5         |    Il sistema notifica un messaggio d'errore   con la descrizione del porblema                                                               |

---

#### Use case 4.5, UC4.5 Visualizzazione tutti i gateway di una network

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   |L'utente è autenticato nel sistema |
||L'utente ha ruolo di Admin,Operator o Viewer|
|  Post condition  |  Visualizzazione di tutti i gateway di una network   |
| Nominal Scenario |         4.5.1         |
|     Variants     |                                            |
|    Exceptions    |                        4.5.2                       |

##### Scenario 4.5.1

|  Scenario 4.5.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | L'utente è autenticato nel sistema |
||L'utenete ha ruolo di Admin,Operator o Viewer|
| Post condition   |  Visualizzazione tutti gateway di una network  |
|     Step#        |                                Description                                 |
|       1          |    L'utente inserisce il codice della network di cui visualizzare i gateway                                                                        |
|       2          |  Il sistema controlla che la network inserita esista                                                                      |
|      3         |     Il   sistema mostra all'utente tutti i gateway di quella network con i relativi sensori associati                                                                    |

##### Scenario 4.5.2

|  Scenario 4.5.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | L'utente è autenticato nele sistema |
||L'utente ha ruolo di Admin,Operator o Viewer|
| Post condition   |  Mostrato messaggio d'errore  |
|     Step#        |                                Description                                 |
|       1          |        L'utente inserisce il codice della network di cui visualizzare i gateway                                                                    |
|       2          |   Il sistema controlla che la network esista                                                                         |
|      3         |     Il sistema rileva che la network non esiste e invia un messaggio d'errore all'utente                                                                       |

#### Use case 5.1, UC5.1

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 5.1.1

|  Scenario 5.1.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          | \<Step description>                                                      |
|       2          | \<Step description>                                                      |

##### Scenario 5.1.2

|  Scenario 5.1.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          | \<Step description>                                                      |
|       2          | \<Step description>                                                      |

---

#### Use case 5.2, UC5.2

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 5.2.1

|  Scenario 5.2.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          | \<Step description>                                                      |
|       2          | \<Step description>                                                      |

##### Scenario 5.2.2

|  Scenario 5.2.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          | \<Step description>                                                      |
|       2          | \<Step description>                                                      |

---

#### Use case 5.3, UC5.3

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 5.3.1

|  Scenario 5.3.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          | \<Step description>                                                      |
|       2          | \<Step description>                                                      |

##### Scenario 5.3.2

|  Scenario 5.3.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          | \<Step description>                                                      |
|       2          | \<Step description>                                                      |

---

#### Use case 5.4, UC5.4

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 5.4.1

|  Scenario 5.4.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          | \<Step description>                                                      |
|       2          | \<Step description>                                                      |

##### Scenario 5.4.2

|  Scenario 5.4.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          | \<Step description>                                                      |
|       2          | \<Step description>                                                      |

---

#### Use case 5.5, UC5.5

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 5.5.1

|  Scenario 5.5.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          | \<Step description>                                                      |
|       2          | \<Step description>                                                      |

##### Scenario 5.5.2

|  Scenario 5.5.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          | \<Step description>                                                      |
|       2          | \<Step description>                                                      |

---

#### Use case 6.1, UC6.1

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 6.1.1

|  Scenario 6.1.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          | \<Step description>                                                      |
|       2          | \<Step description>                                                      |

##### Scenario 6.1.2

|  Scenario 6.1.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          | \<Step description>                                                      |
|       2          | \<Step description>                                                      |

---

#### Use case 6.2, UC6.2

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 6.2.1

|  Scenario 6.2.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          | \<Step description>                                                      |
|       2          | \<Step description>                                                      |

##### Scenario 6.2.2

|  Scenario 6.2.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          | \<Step description>                                                      |
|       2          | \<Step description>                                                      |

---

#### Use case 6.3, UC6.3

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 6.3.1

|  Scenario 6.3.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          | \<Step description>                                                      |
|       2          | \<Step description>                                                      |

##### Scenario 6.3.2

|  Scenario 6.3.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          | \<Step description>                                                      |
|       2          | \<Step description>                                                      |

---

#### Use case 6.4, UC6.4 Visualizzazione outliers di un sensore specifico

| Actors Involved  |       Utente                                                               |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | L'utente è autenticato nel sistema |
||L'utente ha ruolo di Admin,Operator o Viewer|
|  Post condition  |  Visualizzazione outliers di un sensore specifico   |
| Nominal Scenario |        Scenario 6.4.1 |
|     Variants     |                                           |
|    Exceptions    |                        Scenario 6.4.2                        |

##### Scenario 6.4.1

|  Scenario 6.4.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | L'utente è autenticato nel sistema|
||L'utente ha ruolo di Admin,Operator o Viewer|
| Post condition   |  Viusalizzaione outliers di  un sensore specifico |
|     Step#        |                                Description                                 |
|       1          | L'utente inserisce il codice della network a cui appartiene il gateway del sensore                                                      |
|       2        | L'utente inserisce il MAC del gateway a cui è associato il sensore                                                     |
|3|L'utente inserisce il MAC del sensore di cui vuole visualizzare gli outliers |
|4|Il sistema controlla che network,gateway e sensore inseriti esistano|
|5|Il sistema mostra gli outliers delle misurazioni di quel specifico sensore |

##### Scenario 6.4.2

|  Scenario 6.4.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | L'utente è autenticato nel sistema|
||L'utente ha ruolo di Admin,Operator o Viewer|
| Post condition   |  Mostrato messaggio d'errore  |
|     Step#        |                                Description                                 |
|       1          | L'utente inserisce il codice della network a cui appartiene il gateway del sensore                                                      |
|       2        | L'utente inserisce il MAC del gateway a cui è associato il sensore                                                     |
|3|L'utente inserisce il MAC del sensore di cui vuole visualizzare gli outliers |
|4|Il sistema controlla che network,gateway e sensore inseriti esistano|
|5|Il sistema rileva che network,gateway o sensore inserito non esistono |
|6|Il sistema notifica un messaggio d'errore con la descrizione del problema|
---

#### Use case 6.5, UC6.5 Visualizzazione misurazioni di una network specifica

| Actors Involved  |                Utente                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | L'utente è autenticato nel sistema |
||L'utente ha ruolo di Admin,Operator o Viewer|
|  Post condition  |  Visualizzazione misurazioni di una networl specifica   |
| Nominal Scenario |        Scenario 6.5.1 |
|     Variants     |                                           |
|    Exceptions    |                        Scenario 6.5.2                        |

##### Scenario 6.5.1

|  Scenario 6.5.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | L'utente è autenticato nel sistema|
||L'utente ha ruolo di Admin,Operator o Viewer|
| Post condition   |  Viusalizzaione misurazioni di  una network specifica |
|     Step#        |                                Description                                 |
|       1          | L'utente inserisce il codice della network di cui visualizzare le misurazioni  |
|2|Il sistema controlla che la network esista|
|3|Il sistema mostra le misurazioni dei sensori appartenenti a quella specifica network |

##### Scenario 6.5.2

|  Scenario 6.5.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | L'utente è autenticato nel sistema|
||L'utente ha ruolo di Admin,Operator o Viewer|
| Post condition   |  Mostrato messaggio d'errore  |
|     Step#        |                                Description                                 |
|       1          | L'utente inserisce il codice della network di cui vuole visualizzazare le misurazioni    |
|2|Il sistema controlla che la network inserita esista|
|3|Il sistema rileva che la network inserita non esiste|
|4|Il sistema notifica un messaggio d'errore con la descrizione del problema|


---

#### Use case 6.6, UC6.6

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 6.6.1

|  Scenario 6.6.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          | \<Step description>                                                      |
|       2          | \<Step description>                                                      |

##### Scenario 6.6.2

|  Scenario 6.6.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          | \<Step description>                                                      |
|       2          | \<Step description>                                                      |

---

#### Use case 6.7, UC6.7

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 6.7.1

|  Scenario 6.7.1  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          | \<Step description>                                                      |
|       2          | \<Step description>                                                      |

##### Scenario 6.7.2

|  Scenario 6.7.2  |                                                                            |
| :--------------: | :------------------------------------------------------------------------: |
|  Precondition    | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition   |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#        |                                Description                                 |
|       1          | \<Step description>                                                      |
|       2          | \<Step description>                                                      |

## Glossary

\<use UML class diagram to define important terms, or concepts in the domain of the application, and their relationships>

\<concepts must be used consistently all over the document, ex in use cases, requirements etc>

## System Design

\<describe here system design>

\<must be consistent with Context diagram>

## Deployment Diagram

\<describe here deployment diagram >
