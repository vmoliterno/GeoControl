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
    - [Use case 2.1, UC2.1](#use-case-21-uc21)
    - [Use case 2.2, UC2.2](#use-case-22-uc22)
    - [Use case 2.3, UC2.3](#use-case-23-uc23)
    - [Use case 2.4, UC2.4](#use-case-24-uc24)
    - [Use case 2.5, UC2.5](#use-case-25-uc25)
    - [Use case 3.1, UC3.1](#use-case-31-uc31)
    - [Use case 3.2, UC3.2](#use-case-32-uc32)
    - [Use case 3.3, UC3.3](#use-case-33-uc33)
    - [Use case 3.4, UC3.4](#use-case-34-uc34)
    - [Use case 3.5, UC3.5](#use-case-35-uc35)
    - [Use case 4.1, UC4.1](#use-case-41-uc41)
    - [Use case 4.2, UC4.2](#use-case-42-uc42)
    - [Use case 4.3, UC4.3](#use-case-43-uc43)
    - [Use case 4.4, UC4.4](#use-case-44-uc44)
    - [Use case 4.5, UC4.5](#use-case-45-uc45)
    - [Use case 5.1, UC5.1](#use-case-51-uc51)
    - [Use case 5.2, UC5.2](#use-case-52-uc52)
    - [Use case 5.3, UC5.3](#use-case-53-uc53)
    - [Use case 5.4, UC5.4](#use-case-54-uc54)
    - [Use case 5.5, UC5.5](#use-case-55-uc55)
    - [Use case 6.1, UC6.1](#use-case-61-uc61)
    - [Use case 6.2, UC6.2](#use-case-62-uc62)
    - [Use case 6.3, UC6.3](#use-case-63-uc63)
    - [Use case 6.4, UC6.4](#use-case-64-uc64)
    - [Use case 6.5, UC6.5](#use-case-65-uc65)
    - [Use case 6.6, UC6.6](#use-case-66-uc66)
    - [Use case 6.7, UC6.7](#use-case-67-uc67) - [Glossary](#glossary)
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

| Scenario 2.1.1 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#      |                                Description                                 |
|       1        |                                                                            |
|       2        |                                                                            |
|      ...       |                                                                            |

##### Scenario 2.1.2

| Scenario 2.1.2 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#      |                                Description                                 |
|       1        |                                                                            |
|       2        |                                                                            |
|      ...       |                                                                            |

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

| Scenario 2.2.1 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#      |                                Description                                 |
|       1        |                            \<Step description>                             |
|       2        |                            \<Step description>                             |

##### Scenario 2.2.2

| Scenario 2.2.2 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#      |                                Description                                 |
|       1        |                            \<Step description>                             |
|       2        |                            \<Step description>                             |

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

| Scenario 2.3.1 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#      |                                Description                                 |
|       1        |                                                                            |
|       2        |                                                                            |
|      ...       |                                                                            |

##### Scenario 2.3.2

| Scenario 2.3.2 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#      |                                Description                                 |
|       1        |                                                                            |
|       2        |                                                                            |
|      ...       |                                                                            |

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

| Scenario 2.4.1 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#      |                                Description                                 |
|       1        |                                                                            |
|       2        |                                                                            |
|      ...       |                                                                            |

##### Scenario 2.4.2

| Scenario 2.4.2 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#      |                                Description                                 |
|       1        |                                                                            |
|       2        |                                                                            |
|      ...       |                                                                            |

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

| Scenario 2.5.1 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#      |                                Description                                 |
|       1        |                                                                            |
|       2        |                                                                            |
|      ...       |                                                                            |

##### Scenario 2.5.2

| Scenario 2.5.2 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#      |                                Description                                 |
|       1        |                                                                            |
|       2        |                                                                            |
|      ...       |                                                                            |

---

#### Use case 3.1, Network creation (UC3.1)

| Actors involved  | User                                                        |
| :--------------: | :---------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator |
|  Post condition  | New Network created in the system                           |
| Nominal Scenario | S3.1.1                                                      |
|     Variants     | NONE                                                        |
|    Exceptions    | S3.1.2, S3.1.3, S3.1.4                                      |


##### Scenario S3.1.1


| Scenario S3.1.1 | Creation of a new network                                   |
| :-------------: | :---------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin or an Operator |
| Post condition  | New Network registered in the system                        |
|                 | A confirmation message is shown                             |
|      Step#      | Description                                                 |
|        1        | The User requests to register a new Network                 |
|        2        | The System prompts the user for: code, name, and description of the Network |
|        3        | The User provides the requested information                 |
|        4        | The System validates the data: all data is valid            |
|        5        | The System creates the new Network                          |
|        6        | The System shows a confirmation message                     |


##### Scenario S3.1.2


| Scenario S3.1.2 | Attempted Network creation with invalid data                       |
| :-------------: | :----------------------------------------------------------------- |
|  Precondition   | The User is logged in the System as an Admin or an Operator        |
|                 | The input data is invalid or incomplete                            |
| Post condition  | An error message is shown                                          |
|      Step#      | Description                                                        |
|        1        | The User requests to register a new Network                        |
|        2        | The System prompts the user for: code, name, and description of the Network |
|        3        | The User provides the requested information                        |
|        4        | The System validates the data: at least one invalid parameter found |
|        5        | The System shows an error message with an explanation              |


##### Scenario S3.1.3


| Scenario S3.1.3 | Attempted Network creation with a code already in use              |
| :-------------: | :----------------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin or an Operator        |
|                 | At least one Network exists in the system                          |
| Post condition  | An error message is shown                                          |
|      Step#      | Description                                                        |
|        1        | The User requests to register a new Network                        |
|        2        | The System prompts the user for: code, name, and description of the Network |
|        3        | The User provides the requested information                        |
|        4        | The System validates the data: a Network with the provided code already exists in the system |
|        5        | The System shows an error message with an explanation              |


##### Scenario S3.1.4


| Scenario S3.1.4 | Attempted Network creation without proper authentication           |
| :-------------: | :----------------------------------------------------------------- |
|  Precondition   | The User is not logged in or is logged as a Viewer                 |
| Post condition  | An error message is shown                                          |
|      Step#      | Description                                                        |
|        1        | The User requests to register a new Network                        |
|        2        | The System detects that the User does not have the necessary authorization to perform the requested operation |
|        3        | The System shows an error message with an explanation              |

#### Use case 3.2, Network elimination (UC3.2)

| Actors involved  | User                                                        |
| :--------------: | :---------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator |
|                  | At least one Network exists in the system                   |
|  Post condition  | Network removed from the system                             |
| Nominal Scenario | S3.2.1                                                      |
|     Variants     | S3.2.2                                              |
|    Exceptions    | S3.2.3, S3.2.4                                              |


##### Scenario S3.2.1


| Scenario S3.2.1 | Network deletion with cascade deletion of gateways            |
| :-------------: | :------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin or an Operator   |
|                 | The Network to be deleted exists in the system                |
|                 | The Network has at least one Gateway associated with it       |
| Post condition  | Network and its associated Gateways successfully deleted      |
|      Step#      | Description                                                   |
|        1        | The User requests to delete a Network, with cascade deletion option |
|        2        | The System checks the existence of the Network through its unique code. The requested Network exists in the system. |
|        3        | The System displays a confirmation warning containing the list of all Gateways associated with the Network that will be deleted along with it |
|        4        | The User confirms the operation                               |
|        5        | The System deletes the Network and the corresponding Gateways from the system |
|        6        | The System notifies the User of the successful deletion       |


##### Scenario S3.2.2


| Scenario S3.2.2 | Empty Network deletion                                         |
| :-------------: | :------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin or an Operator   |
|                 | The Network to be deleted exists in the system                |
|                 | The Network has no associated Gateways                        |
| Post condition  | Network successfully deleted                                  |
|      Step#      | Description                                                   |
|        1        | The User requests to delete a Network                         |
|        2        | The System checks the existence of the Network through its unique code. The requested Network exists in the system. |
|        3        | The System displays a confirmation warning                    |
|        4        | The User confirms the operation                               |
|        5        | The System deletes the Network from the system                |
|        6        | The System notifies the User of the successful deletion       |


##### Scenario S3.2.3


| Scenario S3.2.3 | Attempted Network deletion with incorrect code                |
| :-------------: | :------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin or an Operator   |
| Post condition  | An error message is shown                                     |
|      Step#      | Description                                                   |
|        1        | The User requests to delete a Network                         |
|        2        | The System checks the existence of the Network through its unique code. No Network in the system is associated with that code. |
|        3        | The System shows an error message with an explanation         |


##### Scenario S3.2.4


| Scenario S3.2.4 | Attempted Network deletion without authorization              |
| :-------------: | :------------------------------------------------------------ |
|  Precondition   | The User is not logged in or is logged as a Viewer            |
| Post condition  | An error message is shown                                     |
|      Step#      | Description                                                   |
|        1        | The User requests to delete a Network                         |
|        2        | The System detects that the User does not have the necessary authorization to perform the requested operation |
|        3        | The System shows an error message with an explanation         |

#### Use case 3.3, Modify network (UC3.3)

| Actors involved  | User                                                        |
| :--------------: | :---------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator |
|                  | At least one Network exists in the system                   |
|  Post condition  | Network modified                                            |
| Nominal Scenario | S3.3.1                                                      |
|     Variants     | NONE                                                        |
|    Exceptions    | S3.3.2, S3.3.3, S3.3.4, S3.3.5                              |


##### Scenario S3.3.1


| Scenario S3.3.1 | Modification of a Network                                     |
| :-------------: | :------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin or an Operator   |
|                 | The Network to be modified exists in the system               |
| Post condition  | Network correctly modified                                    |
|      Step#      | Description                                                   |
|        1        | The User requests to modify a Network                         |
|        2        | The System checks the existence of the Network through its unique code. The requested Network exists in the system. |
|        3        | The System prompts the User for the data to be modified, pre-loading the existing data. |
|        4        | The User confirms the operation                               |
|        5        | The System validates the data: all data is valid              |
|        6        | The System modifies the corresponding Network                 |
|        7        | The System notifies the User of the successful modification   |


##### Scenario S3.3.2


| Scenario S3.3.2 | Attempted Network modification with invalid data              |
| :-------------: | :------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin or an Operator   |
|                 | The Network to be modified exists in the system               |
| Post condition  | An error message is shown                                     |
|      Step#      | Description                                                   |
|        1        | The User requests to modify a Network                         |
|        2        | The System checks the existence of the Network through its unique code. The requested Network exists in the system. |
|        3        | The System prompts the User for the data to be modified, pre-loading the existing data. |
|        4        | The User confirms the operation                               |
|        5        | The System validates the data: at least one invalid parameter found|
|        6        | The System shows an error message with an explanation         |


##### Scenario S3.3.3


| Scenario S3.3.3 | Attempted Network modification with a code already in use     |
| :-------------: | :------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin or an Operator   |
|                 | The Network to be modified exists in the system               |
| Post condition  | An error message is shown                                     |
|      Step#      | Description                                                   |
|        1        | The User requests to modify a Network                         |
|        2        | The System checks the existence of the Network through its unique code. The requested Network exists in the system. |
|        3        | The System prompts the User for the data to be modified, pre-loading the existing data. |
|        4        | The User confirms the operation                               |
|        5        | The System validates the data: a Network with the provided code already exists in the system. |
|        6        | The System shows an error message with an explanation         |


##### Scenario S3.3.4


| Scenario S3.3.4 | Attempted Network modification with incorrect code            |
| :-------------: | :------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin or an Operator   |
| Post condition  | An error message is shown                                     |
|      Step#      | Description                                                   |
|        1        | The User requests to modify a Network                         |
|        2        | The System checks the existence of the Network through its unique code. No Network in the system is associated with that code. |
|        3        | The System shows an error message with an explanation         |


##### Scenario S3.3.5


| Scenario S3.3.5 | Attempted Network modification without authorization          |
| :-------------: | :------------------------------------------------------------ |
|  Precondition   | The User is not logged in or is logged as a Viewer            |
| Post condition  | An error message is shown                                     |
|      Step#      | Description                                                   |
|        1        | The User requests to modify a Network                         |
|        2        | The System detects that the User does not have the necessary authorization to perform the requested operation |
|        3        | The System shows an error message with an explanation         |


#### Use case 3.4, View network details (UC3.4)

| Actors involved  | User                                                           |
| :--------------: | :------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator, or Viewer |
|                  | At least one Network exists in the system                      |
|  Post condition  | Network details displayed                                      |
| Nominal Scenario | S3.4.1                                                         |
|     Variants     | NONE                                                           |
|    Exceptions    | S3.4.2, S3.4.3                                                 |


##### Scenario S3.4.1


| Scenario S3.4.1 | Visualize a single Network                                         |
| :-------------: | :------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin, Operator or Viewer |
|                 | The Network to be visualized exists in the system                 |
| Post condition  | Network details displayed                                     |
|      Step#      | Description                                                   |
|        1        | The User requests to visualize a Network                           |
|        2        | The System checks the existence of the Network through its unique code. The requested Network exists in the system. |
|        3        | The System displays the Network data, also showing details related to the Gateways associated with it and the Sensors connected to each Gateway present |


##### Scenario S3.4.2


| Scenario S3.4.2 | Attempt to visualize Network with wrong code                 |
| :-------------: | :------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin, Operator or Viewer |
| Post condition  | An error message is shown                                     |
|      Step#      | Description                                                   |
|        1        | The User requests to visualize a Network                           |
|        2        | The System checks the existence of the Network through its unique code. No Network in the system is associated with that code. |
|        3        | The System shows an error message with an explanation         |


##### Scenario S3.4.3


| Scenario S3.4.3 | Attempted to visualize Network without authentication              |
| :-------------: | :------------------------------------------------------------ |
|  Precondition   | The User is not authenticated                                 |
| Post condition  | An error message is shown                                     |
|      Step#      | Description                                                   |
|        1        | The User requests to view a Network                           |
|        2        | The System detects that the User is not authenticated in the system, so he doesn't have the necessary authorization to perform the requested operation |
|        3        | The System shows an error message with an explanation         |

#### Use case 3.5, Visualize all the Networks (UC3.5)

| Actors involved  | User                                                           |
| :--------------: | :------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator, or Viewer |
|                  | At least one Network exists in the system                      |
|  Post condition  | All Networks displayed                                         |
| Nominal Scenario | S3.5.1                                                         |
|     Variants     | S3.5.2                                                         |
|    Exceptions    | S3.5.3                                                         |


##### Scenario S3.5.1


| Scenario S3.5.1 | Visualize all Networks                                             |
| :-------------: | :------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin, Operator, or Viewer |
|                 | At least one Network exists in the system                     |
| Post condition  | List of all existing Networks displayed                       |
|      Step#      | Description                                                   |
|        1        | The User requests to visualize all Networks                        |
|        2        | The System retrieves the complete list of Networks present in the system |
|        3        | The System displays the complete list of Networks, with potential details about associated Gateways and Sensors |


##### Scenario S3.5.2


| Scenario S3.5.2 | Attempted to visualize all Networks with no Networks registered in the system |
| :-------------: | :-------------------------------------------------------------------- |
|  Precondition   | The User is logged in the system with any role                        |
|                 | The system has no registered Networks                                 |
| Post condition  | A notification is displayed                                           |
|      Step#      | Description                                                           |
|        1        | The User requests to visualize all Networks                                |
|        2        | The System finds no Networks in the system                            |
|        3        | The System displays a message informing about the absence of Networks |


##### Scenario S3.5.3


| Scenario S3.5.3 | Attempted viewing of all Networks without authorization         |
| :-------------: | :-------------------------------------------------------------- |
|  Precondition   | The User is not authenticated                                   |
| Post condition  | An error message is shown                                       |
|      Step#      | Description                                                     |
|        1        | The User requests to view all Networks                          |
|        2        | The System detects that the User is not authenticated in the system, so he doesn't have the necessary authorization to perform the requested operation |
|        3        | The System shows an error message with an explanation           |

#### Use case 4.1, UC4.1

##### FR4.1 Creation of gateway given a network

| Actors involved  | User                                                        |
| :--------------: | :---------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator |
|                  | The Network exists in the specified path                    |
|  Post condition  | New Gateway created for the specified network                |
| Nominal Scenario | S4.1.1                                                      |
|     Variants     | NONE                                                        |
|    Exceptions    | S4.1.2, S4.1.3, S4.1.4, S4.1.5                              |


##### Scenario 4.1.1

| Scenario S4.1.1 | Creation of a new gateway                                    |
| :-------------: | :---------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin or an Operator |
|                 | The Network exists in the specified path                    |
| Post condition  | New Gateway created for the specified network                |
|                 | A confirmation message is shown                             |
|      Step#      | Description                                                 |
|        1        | The User requests to register a new Gateway                  |
|        2        | The System prompts the user for the required information    |
|        3        | The User provides the requested information                 |
|        4        | The System validates the data: all data is valid            |
|        5        | The System creates the new gateway                           |
|        6        | The System shows a confirmation message                     |


##### Scenario 4.1.2

| Scenario S4.1.2 | Attempted Gateway creation without proper authentication                            |
| :-------------: | :--------------------------------------------------------------------------------- |
|  Precondition   | The User is not logged or is logged as a Viewer                                    |
| Post condition  | An error message is shown                                                          |
|      Step#      | Description                                                                        |
|        1        | The User requests to register a new Gateway                                         |
|        2        | The System blocks the operation because the User does not have te right privileges |
|        3        | The System shows an error message with an explanation                              |


##### Scenario S4.1.3


| Scenario S4.1.3 | Attempted Gateway creation with MAC address already in use        |
| :-------------: | :--------------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin or an Operator      |
|                 | The MAC address is already in use                                |
| Post condition  | An error message is shown                                        |
|      Step#      | Description                                                      |
|        1        | The User requests to register a new Gateway                       |
|        2        | The System prompts the user for the required information         |
|        3        | The User provides the requested information                      |
|        4        | The System validates the data: the MAC address is already in use |
|        5        | The System shows an error message with an explanation            |


##### Scenario S4.1.4


| Scenario S4.1.4 | Attempted Gateway creation with invalid data                         |
| :-------------: | :------------------------------------------------------------------ |
|  Precondition   | The User is logged in the System as an Admin or an Operator         |
|                 | The input data is invalid or incomplete                             |
| Post condition  | An error message is shown                                           |
|      Step#      | Description                                                         |
|        1        | The User requests to register a new Gateway                          |
|        2        | The System prompts the user for the required information            |
|        3        | The User provides the requested information                         |
|        4        | The System validates the data: at least one invalid parameter found |
|        5        | The System shows an error message with an explanation               |


##### Scenario S4.1.5


| Scenario S4.1.5 | Attempted Gateway creation with invalid Newtork path          |
| :-------------: | :----------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin or an Operator  |
|                 | The Network does not exist in the specified path             |
| Post condition  | An error message is shown                                    |
|      Step#      | Description                                                  |
|        1        | The User requests to register a new Gateway                   |
|        2        | The System prompts the user for the required information     |
|        3        | The User provides the requested information                  |
|        4        | The System validates the data: the Network path is incorrect |
|        5        | The System shows an error message with an explanation        |


---


#### Use case 4.2, UC4.2

##### FR4.2 Gateway Removal

| Actors Involved  | User                                                        |
| :--------------: | :---------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator |
|                  | At least one Gateway must exist                             |
|  Post condition  | Gateway removed from the system                             |
| Nominal Scenario | Scenario 4.2.1                                              |
|     Variants     | Scenario 4.2.2, Scenario 4.2.3                              |
|    Exceptions    | Scenario 4.2.4, Scenario 4.2.5                              |

##### Scenario 4.2.1

| Scenario 4.2.1 | Gateway removal with cascading deletion of sensors                                                         |
| :------------: | :-------------------------------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator                                               |
|                | At least one Gateway must exist with at least one sensor associated                                       |
| Post condition | Gateway removed from the system                                                                           |
|     Step#      | Description                                                                                               |
|       1        | The User selects the network from which to choose the Gateway to remove                                   |
|       2        | The User chooses which Gateway to delete from the selected network                                        |
|       3        | The User requests to delete the selected Gateway, with the option to delete all associated sensors        |
|       4        | The System displays a confirmation prompt containing the list of all sensors associated with the Gateway  |
|       5        | The User confirms the operation                                                                           |
|       6        | The System deletes the Gateway and its associated sensors from the system                                 |
|       7        | The System notifies the User of the successful deletion                                                   |

##### Scenario 4.2.2

| Scenario 4.2.2 | Gateway removal with sensor reassignment                                                                      |
| :------------: | :------------------------------------------------------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin or an Operator                                                   |
|                | At least one Gateway must exist with at least one sensor associated                                           |
| Post condition | Gateway removed from the system, sensors disassociated from the Gateway                                       |
|     Step#      | Description                                                                                                   |
|       1        | The User selects the network from which to choose the Gateway to remove                                       |
|       2        | The User chooses which Gateway to delete from the selected network                                            |
|       3        | The User requests to delete the selected Gateway, with the option to disassociate sensors from the Gateway    |
|       4        | The System displays a confirmation prompt containing the list of all sensors associated with the Gateway      |
|       5        | The User confirms the operation                                                                               |
|       6        | The System removes the Gateway from the system and removes the reference from the sensors                     |
|       7        | The System notifies the User of the successful deletion                                                       |

##### Scenario 4.2.3

| Scenario 4.2.3 | Empty Gateway removal                                           |
| :------------: | :------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator    |
|                | At least one Gateway must exist with no associated sensors     |
| Post condition | Gateway removed from the system                                |
|     Step#      | Description                                                    |
|       1        | The User selects the network from which to choose the Gateway to remove |
|       2        | The User chooses which Gateway to delete from the selected network |
|       3        | The User requests to delete the selected Gateway               |
|       4        | The System displays a confirmation prompt                      |
|       5        | The User confirms the operation                                |
|       6        | The System removes the Gateway from the system                 |
|       7        | The System notifies the User of the successful deletion        |

##### Scenario 4.2.4

| Scenario 4.2.4 | Attempted Gateway removal with non-existent Gateway             |
| :------------: | :------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator    |
|                | At least one Gateway must exist with at least one sensor associated |
| Post condition | Error message displayed                                        |
|     Step#      | Description                                                    |
|       1        | The User selects the network from which to choose the Gateway to remove |
|       2        | The User enters the MAC address of the Gateway to delete       |
|       3        | The System cannot find the network or the Gateway to delete    |
|       4        | The System displays an error message with the problem description |

##### Scenario 4.2.5

| Scenario 4.2.5 | Attempted Gateway removal without proper authentication                            |
| :------------: | :--------------------------------------------------------------------------------- |
|  Precondition  | The User is not logged in or is logged as a Viewer                                 |
| Post condition | Error message displayed                                                            |
|     Step#      | Description                                                                        |
|       1        | The User attempts to remove a Gateway                                              |
|       2        | The System blocks the operation because the User does not have the right privileges|
|       3        | The System displays an error message with an explanation                           |

---

#### Use case 4.3, UC4.3

##### FR4.3 Gateway Modification

| Actors Involved  | User                                                        |
| :--------------: | :---------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator |
|                  | At least one Gateway must exist                             |
|  Post condition  | Gateway modified                                            |
| Nominal Scenario | Scenario 4.3.1                                              |
|     Variants     | NONE                                                        |
|    Exceptions    | Scenario 4.3.2, Scenario 4.3.3, Scenario 4.3.4, Scenario 4.3.5 |

##### Scenario 4.3.1

| Scenario 4.3.1 | Successful Gateway modification                              |
| :------------: | :---------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator |
|                | At least one Gateway must exist                             |
| Post condition | Gateway successfully modified                               |
|     Step#      | Description                                                 |
|       1        | The User selects the network from which to choose the Gateway to modify |
|       2        | The User chooses which Gateway to modify from the selected network |
|       3        | The User enters the modified data                           |
|       4        | The System validates that the entered data is correct       |
|       5        | The System updates the Gateway                              |
|       6        | The System notifies the User of the successful Gateway modification |

##### Scenario 4.3.2

| Scenario 4.3.2 | Attempted Gateway modification without proper authentication                        |
| :------------: | :--------------------------------------------------------------------------------- |
|  Precondition  | The User is not logged in or is logged as a Viewer                                 |
| Post condition | Error message displayed                                                            |
|     Step#      | Description                                                                        |
|       1        | The User attempts to modify a Gateway                                              |
|       2        | The System blocks the operation because the User does not have the right privileges|
|       3        | The System displays an error message with an explanation                           |

##### Scenario 4.3.3

| Scenario 4.3.3 | Attempted Gateway modification with MAC address already in use |
| :------------: | :------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin or an Operator   |
|                | At least one Gateway must exist                               |
| Post condition | The User cannot modify the Gateway and an error message is displayed |
|     Step#      | Description                                                   |
|       1        | The User selects the network from which to choose the Gateway to modify |
|       2        | The User chooses which Gateway to modify from the selected network |
|       3        | The User enters the modified data                             |
|       4        | The System validates the entered data                         |
|       5        | The System detects that the MAC address is already in use     |
|       6        | The System displays an error message with the problem description |

##### Scenario 4.3.4

| Scenario 4.3.4 | Attempted Gateway modification with missing or incomplete input data |
| :------------: | :----------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator        |
|                | At least one Gateway must exist                                    |
| Post condition | The User cannot modify the Gateway and an error message is displayed |
|     Step#      | Description                                                        |
|       1        | The User selects the network from which to choose the Gateway to modify |
|       2        | The User chooses which Gateway to modify from the selected network |
|       3        | The User enters the modified data                                  |
|       4        | The System validates the entered data                              |
|       5        | The System detects missing or incomplete data                      |
|       6        | The System displays an error message with the problem description  |

##### Scenario 4.3.5

| Scenario 4.3.5 | Attempted Gateway modification with non-existent Gateway       |
| :------------: | :------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin or an Operator   |
|                | At least one Gateway must exist                               |
| Post condition | The User cannot modify the Gateway and an error message is displayed |
|     Step#      | Description                                                   |
|       1        | The User selects the network from which to choose the Gateway to modify |
|       2        | The User chooses which Gateway to modify from the selected network |
|       3        | The User enters the modified data                             |
|       4        | The System validates the entered data                         |
|       5        | The System detects that the Gateway cannot be found           |
|       6        | The System displays an error message with the problem description |

---

#### Use case 4.4, UC4.4

##### FR4.4 Gateway Visualization

| Actors Involved  | User                                                           |
| :--------------: | :------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator or Viewer |
|  Post condition  | Gateway data visualization                                      |
| Nominal Scenario | Scenario 4.4.1                                                  |
|     Variants     | NONE                                                            |
|    Exceptions    | Scenario 4.4.2, Scenario 4.4.3                                  |

##### Scenario 4.4.1

| Scenario 4.4.1 | Successful Gateway visualization                                                       |
| :------------: | :------------------------------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer                       |
| Post condition | Gateway data visualization                                                            |
|     Step#      | Description                                                                           |
|       1        | The User enters the code of the network to which the Gateway to be visualized belongs |
|       2        | The User enters the MAC address of the Gateway to visualize                           |
|       3        | The System checks the existence of the network and the related Gateway               |
|       4        | The System displays the data of the Gateway with its associated sensors               |

##### Scenario 4.4.2

| Scenario 4.4.2 | Attempted Gateway visualization without proper authentication                         |
| :------------: | :--------------------------------------------------------------------------------- |
|  Precondition  | The User is not logged in                                                          |
| Post condition | Error message displayed                                                            |
|     Step#      | Description                                                                        |
|       1        | The User attempts to visualize a Gateway                                           |
|       2        | The System blocks the operation because the User is not authenticated              |
|       3        | The System displays an error message with an explanation                           |

##### Scenario 4.4.3

| Scenario 4.4.3 | Gateway visualization with non-existent Gateway                                       |
| :------------: | :------------------------------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer                      |
| Post condition | Error message displayed                                                               |
|     Step#      | Description                                                                           |
|       1        | The User enters the code of the network to which the Gateway to be visualized belongs |
|       2        | The User enters the MAC address of the Gateway to visualize                           |
|       3        | The System checks the existence of the network and the related Gateway                |
|       4        | The System detects that the entered network or Gateway does not exist                 |
|       5        | The System displays an error message with the problem description                     |

---

#### Use case 4.5, UC4.5

##### FR4.5 Visualization of all Gateways in a network

| Actors Involved  | User                                                           |
| :--------------: | :------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator or Viewer |
|  Post condition  | Visualization of all Gateways in a network                       |
| Nominal Scenario | Scenario 4.5.1                                                   |
|     Variants     | Scenario 4.5.4                                                   |
|    Exceptions    | Scenario 4.5.2, Scenario 4.5.3                                   |

##### Scenario 4.5.1

| Scenario 4.5.1 | Successful visualization of all Gateways in a network                            |
| :------------: | :------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer                 |
| Post condition | Visualization of all Gateways in a network                                       |
|     Step#      | Description                                                                      |
|       1        | The User enters the code of the network for which to display the Gateways        |
|       2        | The System checks that the entered network exists                                |
|       3        | The System shows the User all the Gateways of that network with their associated sensors |

##### Scenario 4.5.2

| Scenario 4.5.2 | Attempted visualization of all Gateways without proper authentication                    |
| :------------: | :--------------------------------------------------------------------------------- |
|  Precondition  | The User is not logged in                                                          |
| Post condition | Error message displayed                                                            |
|     Step#      | Description                                                                        |
|       1        | The User attempts to visualize all Gateways in a network                           |
|       2        | The System blocks the operation because the User is not authenticated              |
|       3        | The System displays an error message with an explanation                           |

##### Scenario 4.5.3

| Scenario 4.5.3 | Visualization of all Gateways with non-existent network                            |
| :------------: | :------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer                 |
| Post condition | Error message displayed                                                          |
|     Step#      | Description                                                                      |
|       1        | The User enters the code of the network for which to display the Gateways        |
|       2        | The System checks that the entered network exists                                |
|       3        | The System detects that the network doesn't exist and sends an error message to the User |

##### Scenario 4.5.4

| Scenario 4.5.4 | Visualization of all Gateways in an empty network                                    |
| :------------: | :------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer                 |
|                | The network exists but has no Gateways                                           |
| Post condition | Special message displayed                                                        |
|     Step#      | Description                                                                      |
|       1        | The User enters the code of the network for which to display the Gateways        |
|       2        | The System checks that the entered network exists                                |
|       3        | The System detects that the network has no Gateways and shows a different message to the User |
---

#### Use Case 5.1, UC5.1

##### FR5.1 Creazione di un sensore in uno specifico gateway

| Actors involved  | Admin, Operator                                               |
| :--------------: | :------------------------------------------------------------ |
|   Precondition   | L'utente è autenticato nel sistema con ruolo Admin o Operator |
|                  | Il gateway esiste nella rete specificata                      |
|  Post condition  | Il sensore è stato creato e associato al gateway specificato  |
| Nominal Scenario | S5.1.1                                                        |
|     Variants     | NONE                                                          |
|    Exceptions    | S5.1.2, S5.1.3, S5.1.4, S5.1.5                                |

##### Scenario S5.1.1

| Scenario S5.1.1 |                                                                                              |
| :-------------: | :------------------------------------------------------------------------------------------- |
|  Precondition   | L'utente è autenticato nel sistema con ruolo Admin o Operator                                |
|                 | Il gateway esiste nella rete specificata                                                     |
| Post condition  | Il sensore è stato creato e associato al gateway specificato                                 |
|      Step#      | Descrizione                                                                                  |
|        1        | Utente: accede alla sezione "Sensori" della rete desiderata e seleziona il gateway specifico |
|        2        | Utente: clicca su "Aggiungi nuovo sensore"                                                   |
|        3        | Utente: compila il modulo inserendo i dati richiesti e conferma                              |
|        4        | Sistema: verifica che i dati inseriti siano validi e che il macAddress non sia già in uso    |
|        5        | Sistema: registra il nuovo sensore e lo associa al gateway selezionato                       |
|        6        | Sistema: mostra all’utente un messaggio di conferma della creazione avvenuta con successo    |

##### Scenario S5.1.2

| Scenario S5.1.2 |                                                                                                                                           |
| :-------------: | :---------------------------------------------------------------------------------------------------------------------------------------- |
|  Precondition   | L'utente non è autenticato o non ha i permessi necessari                                                                                  |
| Post condition  | Il sensore non è stato creato                                                                                                             |
|      Step#      | Descrizione                                                                                                                               |
|        1        | Utente: prova ad accedere alla sezione "Sensori" o clicca su "Aggiungi nuovo sensore" senza aver effettuato l'accesso o essendo un Viewer |
|        2        | Sistema: Blocca l'operazione e manda un messaggio di errore sullo schermo che spiega cosa è andato storto                                 |

##### Scenario S5.1.3

| Scenario S5.1.3 |                                                                                                  |
| :-------------: | :----------------------------------------------------------------------------------------------- |
|  Precondition   | L'utente è autenticato nel sistema con ruolo Admin o Operator                                    |
|                 | Il macAddress inserito è già in uso                                                              |
| Post condition  | Il sensore non è stato creato                                                                    |
|      Step#      | Descrizione                                                                                      |
|        1        | Utente: accede alla sezione "Sensori", seleziona il gateway e clicca su "Aggiungi nuovo sensore" |
|        2        | Utente: inserisce un macAddress già utilizzato da un altro sensore                               |
|        3        | Sistema: segnala che il macAddress è già in uso e blocca l’operazione                            |
|        4        | Utente: vede un messaggio di errore e deve correggere il dato per proseguire                     |

##### Scenario S5.1.4

| Scenario S5.1.4 |                                                                                                  |
| :-------------: | :----------------------------------------------------------------------------------------------- |
|  Precondition   | L'utente è autenticato nel sistema con ruolo Admin o Operator                                    |
|                 | I dati inseriti nel modulo sono mancanti o incompleti                                            |
| Post condition  | Il sensore non è stato creato                                                                    |
|      Step#      | Descrizione                                                                                      |
|        1        | Utente: accede alla sezione "Sensori", seleziona il gateway e clicca su "Aggiungi nuovo sensore" |
|        2        | Utente: compila solo parzialmente il modulo e clicca su "Crea sensore"                           |
|        3        | Sistema: rileva che alcuni campi obbligatori non sono stati inseriti                             |
|        4        | Sistema: mostra un messaggio di errore indicando quali campi correggere                          |
|        5        | Utente: deve completare correttamente i dati prima di procedere                                  |

##### Scenario S5.1.5

| Scenario S5.1.5 |                                                                                                                                   |
| :-------------: | :-------------------------------------------------------------------------------------------------------------------------------- |
|  Precondition   | Il gateway selezionato non appartiene alla network indicata                                                                       |
| Post condition  | Il sensore non è stato creato                                                                                                     |
|      Step#      | Descrizione                                                                                                                       |
|        1        | Utente: accede alla sezione "Sensori" e seleziona un gateway e una network in modo che il gateway non appartenga a quella network |
|        2        | Utente: compila il modulo e clicca su "Crea sensore"                                                                              |
|        3        | Sistema: rileva che il gateway non è esistente nella network specificata                                                          |
|        4        | Sistema: mostra un messaggio di errore e blocca la creazione del sensore                                                          |

---

#### Use Case 5.2, UC5.2

##### FR5.2 Eliminazione di un sensore

| Actors involved  | Admin, Operator                                                        |
| :--------------: | :--------------------------------------------------------------------- |
|   Precondition   | L'utente è autenticato nel sistema con ruolo Admin o Operator          |
|                  | Il sensore da eliminare esiste nel gateway e nella network specificati |
|  Post condition  | Il sensore è stato eliminato dal sistema                               |
| Nominal Scenario | S5.2.1                                                                 |
|     Variants     | NONE                                                                   |
|    Exceptions    | S5.2.2, S5.2.3                                                         |

##### Scenario S5.2.1

| Scenario S5.2.1 |                                                                                     |
| :-------------: | :---------------------------------------------------------------------------------- |
|  Precondition   | L'utente è autenticato nel sistema con ruolo Admin o Operator                       |
|                 | Il sensore da eliminare esiste nel gateway e nella network specificati              |
| Post condition  | Il sensore è stato eliminato dal sistema                                            |
|      Step#      | Descrizione                                                                         |
|        1        | Utente: accede alla sezione "Sensori" della rete desiderata                         |
|        2        | Utente: seleziona il sensore da eliminare dalla lista                               |
|        3        | Utente: clicca su "Elimina sensore" e conferma l’operazione nel popup di conferma   |
|        4        | Sistema: verifica che il sensore esista nella rete selezionata                      |
|        5        | Sistema: elimina il sensore                                                         |
|        6        | Sistema: mostra un messaggio di conferma che l'eliminazione è avvenuta con successo |

##### Scenario S5.2.2

| Scenario S5.2.2 |                                                                                                                    |
| :-------------: | :----------------------------------------------------------------------------------------------------------------- |
|  Precondition   | L'utente non è autenticato o non ha i permessi necessari                                                           |
| Post condition  | Il sensore non è stato eliminato                                                                                   |
|      Step#      | Descrizione                                                                                                        |
|        1        | Utente: prova ad accedere alla sezione "Sensori" o clicca su "Elimina" senza essere autenticato o con ruolo Viewer |
|        2        | Sistema: blocca l’operazione e mostra un messaggio che indica la mancanza di autorizzazione                        |

##### Scenario S5.2.3

| Scenario S5.2.3 |                                                                                        |
| :-------------: | :------------------------------------------------------------------------------------- |
|  Precondition   | L'utente è autenticato nel sistema con ruolo Admin o Operator                          |
|                 | Il sensore da eliminare non esiste nel gateway o nella network specificati             |
| Post condition  | Nessun sensore è stato eliminato                                                       |
|      Step#      | Descrizione                                                                            |
|        1        | Utente: accede alla sezione "Sensori" e seleziona un sensore inesistente o già rimosso |
|        2        | Utente: clicca su "Elimina sensore"                                                    |
|        3        | Sistema: non trova il sensore nella rete selezionata                                   |
|        4        | Sistema: mostra un messaggio di errore che indica che il sensore non è stato trovato   |

---

#### Use case 5.3, UC5.3

##### FR5.3 Modifica di un sensore

| Actors involved  | Admin, Operator                                               |
| :--------------: | :------------------------------------------------------------ |
|   Precondition   | L'utente è autenticato nel sistema con ruolo Admin o Operator |
|                  | Il sensore da modificare esiste nella rete specificata        |
|  Post condition  | Il sensore è stato aggiornato con i nuovi dati                |
| Nominal Scenario | S5.3.1                                                        |
|     Variants     | NONE                                                          |
|    Exceptions    | S5.3.2, S5.3.3, S5.3.4, S5.3.5                                |

##### Scenario S5.3.1

| Scenario S5.3.1 |                                                                                                      |
| :-------------: | :--------------------------------------------------------------------------------------------------- |
|  Precondition   | L'utente è autenticato nel sistema con ruolo Admin o Operator                                        |
|                 | Il sensore da modificare esiste nella rete specificata                                               |
| Post condition  | Il sensore è stato aggiornato con i nuovi dati                                                       |
|      Step#      | Descrizione                                                                                          |
|        1        | Utente: accede alla sezione "Sensori" della rete desiderata                                          |
|        2        | Utente: seleziona il sensore da modificare dall'elenco                                               |
|        3        | Utente: clicca su "Modifica sensore" e modifica i dati desiderati nel modulo                         |
|        4        | Utente: conferma cliccando su "Salva modifiche"                                                      |
|        5        | Sistema: verifica che i dati siano validi e che il nuovo macAddress, se presente, non sia già in uso |
|        6        | Sistema: aggiorna i dati del sensore                                                                 |
|        7        | Sistema: mostra un messaggio di conferma dell’avvenuta modifica                                      |

##### Scenario S5.3.2

| Scenario S5.3.2 |                                                                                                                                  |
| :-------------: | :------------------------------------------------------------------------------------------------------------------------------- |
|  Precondition   | L'utente non è autenticato o non ha i permessi necessari                                                                         |
| Post condition  | Il sensore non è stato modificato                                                                                                |
|      Step#      | Descrizione                                                                                                                      |
|        1        | Utente: prova ad accedere alla sezione "Sensori" o a cliccare su "Modifica sensore" senza essere autenticato o essendo un Viewer |
|        2        | Sistema: blocca l’operazione e mostra un messaggio che indica la mancanza di autorizzazione                                      |

##### Scenario S5.3.3

| Scenario S5.3.3 |                                                                                                |
| :-------------: | :--------------------------------------------------------------------------------------------- |
|  Precondition   | L'utente è autenticato nel sistema con ruolo Admin o Operator                                  |
|                 | Il nuovo macAddress inserito è già in uso da un altro sensore                                  |
| Post condition  | Il sensore non è stato modificato                                                              |
|      Step#      | Descrizione                                                                                    |
|        1        | Utente: modifica i dati del sensore e inserisce un macAddress già assegnato a un altro sensore |
|        2        | Sistema: rileva il conflitto e blocca l’operazione                                             |
|        3        | Sistema: mostra un messaggio di errore che richiede di correggere il dato                      |

##### Scenario S5.3.4

| Scenario S5.3.4 |                                                                                       |
| :-------------: | :------------------------------------------------------------------------------------ |
|  Precondition   | L'utente è autenticato nel sistema con ruolo Admin o Operator                         |
|                 | I dati inseriti nel modulo di modifica sono mancanti o incompleti                     |
| Post condition  | Il sensore non è stato modificato                                                     |
|      Step#      | Descrizione                                                                           |
|        1        | Utente: compila solo parzialmente il modulo di modifica e clicca su "Salva modifiche" |
|        2        | Sistema: rileva che alcuni campi obbligatori non sono stati compilati                 |
|        3        | Sistema: mostra un messaggio di errore che indica i campi da completare               |

##### Scenario S5.3.5

| Scenario S5.3.5 |                                                                                                               |
| :-------------: | :------------------------------------------------------------------------------------------------------------ |
|  Precondition   | Il sensore selezionato non ha percorso gateway/network corretto                                               |
| Post condition  | Nessuna modifica è stata effettuata                                                                           |
|      Step#      | Descrizione                                                                                                   |
|        1        | Utente: accede alla sezione "Sensori" e seleziona un sensore con riferimenti a gateway o network non corretti |
|        2        | Sistema: non trova il sensore e mostra un messaggio di errore                                                 |

---

#### Use case 5.4, UC5.4

##### FR5.4 Visualizzazione dettagli di un sensore

| Actors involved  | Admin, Operator, Viewer                                  |
| :--------------: | :------------------------------------------------------- |
|   Precondition   | L'utente è autenticato nel sistema in un qualunque ruolo |
|                  | Il sensore da visualizzare esiste nella rete specificata |
|  Post condition  | L'utente visualizza i dettagli del sensore richiesto     |
| Nominal Scenario | S5.4.1                                                   |
|     Variants     | NONE                                                     |
|    Exceptions    | S5.4.2, S5.4.3                                           |

##### Scenario S5.4.1

| Scenario S5.4.1 |                                                                                        |
| :-------------: | :------------------------------------------------------------------------------------- |
|  Precondition   | L'utente è autenticato nel sistema in un qualunque ruolo                               |
|                 | Il sensore da visualizzare esiste nella rete specificata                               |
| Post condition  | L'utente visualizza i dettagli del sensore richiesto                                   |
|      Step#      | Descrizione                                                                            |
|        1        | Utente: accede alla sezione "Sensori" della rete desiderata                            |
|        2        | Utente: seleziona un sensore                                                           |
|        3        | Sistema: mostra una schermata con tutti i dettagli disponibili del sensore selezionato |

##### Scenario S5.4.2

| Scenario S5.4.2 |                                                                                                  |
| :-------------: | :----------------------------------------------------------------------------------------------- |
|  Precondition   | L'utente non è autenticato                                                                       |
| Post condition  | Nessuna informazione è mostrata                                                                  |
|      Step#      | Descrizione                                                                                      |
|        1        | Utente: prova ad accedere alla sezione "Sensori" senza essere autenticato                        |
|        2        | Sistema: reindirizza alla schermata di login o mostra un messaggio che richiede l’autenticazione |

##### Scenario S5.4.3

| Scenario S5.4.3 |                                                                                      |
| :-------------: | :----------------------------------------------------------------------------------- |
|  Precondition   | L'utente è autenticato nel sistema in un qualunque ruolo                             |
|                 | Il sensore selezionato non esiste nella rete specificata                             |
| Post condition  | Nessuna informazione è mostrata                                                      |
|      Step#      | Descrizione                                                                          |
|        1        | Utente: seleziona un sensore non presente o già rimosso                              |
|        2        | Sistema: mostra un messaggio di errore che indica che il sensore non è stato trovato |

---

#### Use case 5.5, UC5.5

##### FR5.5 Visualizzazione di tutti i sensori in uno specifico gateway

| Actors involved  | Admin, Operator, Viewer                                                          |
| :--------------: | :------------------------------------------------------------------------------- |
|   Precondition   | L'utente è autenticato nel sistema in un qualunque ruolo                         |
|                  | Il gateway selezionato esiste nella rete specificata                             |
|  Post condition  | L'utente visualizza la lista di tutti i sensori associati al gateway selezionato |
| Nominal Scenario | S5.5.1                                                                           |
|     Variants     | S5.5.2                                                                           |
|    Exceptions    | S5.5.3, S5.5.4                                                                   |

##### Scenario S5.5.1

| Scenario S5.5.1 |                                                                                                                      |
| :-------------: | :------------------------------------------------------------------------------------------------------------------- |
|  Precondition   | L'utente è autenticato nel sistema in un qualunque ruolo                                                             |
|                 | Il gateway selezionato esiste nella rete specificata                                                                 |
| Post condition  | L'utente visualizza la lista dei sensori associati al gateway                                                        |
|      Step#      | Descrizione                                                                                                          |
|        1        | Utente: accede alla sezione "Sensori" della rete desiderata                                                          |
|        2        | Utente: seleziona un gateway dall’elenco disponibile                                                                 |
|        3        | Sistema: mostra la lista di tutti i sensori associati al gateway selezionato con le relative informazioni principali |

##### Scenario S5.5.2

| Scenario S5.5.2 |                                                                                        |
| :-------------: | :------------------------------------------------------------------------------------- |
|  Precondition   | L'utente è autenticato nel sistema in un qualunque ruolo                               |
|                 | Il gateway selezionato esiste ma non ha sensori associati                              |
| Post condition  | L'utente visualizza una lista vuota o un messaggio che informa dell’assenza di sensori |
|      Step#      | Descrizione                                                                            |
|        1        | Utente: accede alla sezione "Sensori" e seleziona un gateway esistente                 |
|        2        | Sistema: rileva che non ci sono sensori associati al gateway                           |
|        3        | Sistema: mostra un messaggio tipo "Nessun sensore associato a questo gateway"          |

##### Scenario S5.5.3

| Scenario S5.5.3 |                                                                                                  |
| :-------------: | :----------------------------------------------------------------------------------------------- |
|  Precondition   | L'utente non è autenticato                                                                       |
| Post condition  | Nessuna informazione viene mostrata                                                              |
|      Step#      | Descrizione                                                                                      |
|        1        | Utente: prova ad accedere alla sezione "Sensori" senza essere autenticato                        |
|        2        | Sistema: reindirizza alla schermata di login o mostra un messaggio che richiede l’autenticazione |

##### Scenario S5.5.4

| Scenario S5.5.4 |                                                                                      |
| :-------------: | :----------------------------------------------------------------------------------- |
|  Precondition   | L'utente è autenticato nel sistema in un qualunque ruolo                             |
|                 | Il gateway selezionato non esiste nella rete specificata                             |
| Post condition  | Nessuna informazione viene mostrata                                                  |
|      Step#      | Descrizione                                                                          |
|        1        | Utente: accede alla sezione "Sensori" e seleziona un gateway non esistente           |
|        2        | Sistema: mostra un messaggio di errore che indica che il gateway non è stato trovato |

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

| Scenario 6.1.1 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#      |                                Description                                 |
|       1        |                            \<Step description>                             |
|       2        |                            \<Step description>                             |

##### Scenario 6.1.2

| Scenario 6.1.2 |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#      |                                Description                                 |
|       1        |                            \<Step description>                             |
|       2        |                            \<Step description>                             |

---

#### Use case 6.2, Visualize sensor measurements (UC6.2)

| Actors involved  | User                                                           |
| :--------------: | :------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator, or Viewer |
|                  | At least one Network, Gateway, and Sensor exist in the system  |
|  Post condition  | Sensor measurements displayed                                  |
| Nominal Scenario | S6.2.1                                                         |
|     Variants     | NONE                                                           |
|    Exceptions    | S6.2.2, S6.2.3, S6.2.4                                         |


##### Scenario S6.2.1


| Scenario S6.2.1 | Visualize measurements of a Sensor                                 |
| :-------------: | :------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin, Operator, or Viewer |
|                 | The Sensor must exist in the system                           |
| Post condition  | Sensor measurements displayed                                 |
|      Step#      | Description                                                   |
|        1        | The User requests to visualize the measurements of a Sensor        |
|        2        | The System processes the request: the Network/Gateway/Sensor path is correct |
|        3        | The System displays the complete list of measurements taken by the specified Sensor |


##### Scenario S6.2.2


| Scenario S6.2.2 | Attempted to visualize Sensor measurements with invalid path  |
| :-------------: | :------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin, Operator or Viewer |
| Post condition  | An error message is shown                                     |
|      Step#      | Description                                                   |
|        1        | The User requests to visualize the measurements of a Sensor        |
|        2        | The System processes the request: the Network/Gateway/Sensor path is not correct |
|        3        | The System shows an error message with an explanation         |


##### Scenario S6.2.3


| Scenario S6.2.3 | Attempted to visualize Sensor measurements without authorization |
| :-------------: | :-------------------------------------------------------------- |
|  Precondition   | The User is not authenticated                                   |
| Post condition  | An error message is shown                                       |
|      Step#      | Description                                                     |
|        1        | The User requests to visualize the measurements of a Sensor          |
|        2        | The System detects that the User is not authenticated in the system, so he doesn't have the necessary authorization to perform the requested operation |
|        3        | The System shows an error message with an explanation           |


##### Scenario S6.2.4


| Scenario S6.2.4 | Attempted to visualize Sensor measurements with invalid data  |
| :-------------: | :-------------------------------------------------------------- |
|  Precondition   | The input data provided (e.g. time interval) is entered in a non-standard or incorrect format, or mandatory parameters are missing |
|                 | The User is logged in the system as an Admin, Operator or Viewer |
| Post condition  | An error message is shown                                       |
|      Step#      | Description                                                     |
|        1        | The user attempts to generate measurements without having filled in the required parameters or enters them in an incorrect format |
|        2        | The System displays a message indicating the errors or missing data in the configuration form |


#### Use case 6.3, Visualize statistics of a Sensor (UC6.3)

| Actors involved  | User                                                           |
| :--------------: | :------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator or Viewer |
|                  | At least one Network, Gateway, and Sensor exist in the system  |
|  Post condition  | Sensor statistics displayed                                    |
| Nominal Scenario | S6.3.1                                                         |
|     Variants     | NONE                                                           |
|    Exceptions    | S6.3.2, S6.3.3, S6.3.4                                         |


##### Scenario S6.3.1


| Scenario S6.3.1 | Visualize statistics of a Sensor                                   |
| :-------------: | :------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin, Operator, or Viewer |
|                 | The Sensor must exist in the system                           |
| Post condition  | Sensor statistics displayed                                   |
|      Step#      | Description                                                   |
|        1        | The User requests to visualize the statistics of a Sensor          |
|        2        | The System processes the request: the Network/Gateway/Sensor path is correct |
|        3        | The System displays the statistics of measurements taken by the Sensor |


##### Scenario S6.3.2


| Scenario S6.3.2 | Attempted to visualize Sensor statistics with invalid path    |
| :-------------: | :------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin, Operator or Viewer |
| Post condition  | An error message is shown                                     |
|      Step#      | Description                                                   |
|        1        | The User requests to visualize the statistics of a Sensor          |
|        2        | The System processes the request: the Network/Gateway/Sensor path is not correct |
|        3        | The System shows an error message with an explanation         |


##### Scenario S6.3.3


| Scenario S6.3.3 | Attempted to visualize Sensor statistics without authorization |
| :-------------: | :-------------------------------------------------------------- |
|  Precondition   | The User is not authenticated                                   |
| Post condition  | An error message is shown                                       |
|      Step#      | Description                                                     |
|        1        | The User requests to visualize the statistics of a Sensor            |
|        2        | The System detects that the User is not authenticated in the system, so he doesn't have the necessary authorization to perform the requested operation |
|        3        | The System shows an error message with an explanation           |


##### Scenario S6.3.4


| Scenario S6.3.4 | Attempted to visualize Sensor statistics with invalid data    |
| :-------------: | :-------------------------------------------------------------- |
|  Precondition   | The input data provided (e.g. time interval) is entered in a non-standard or incorrect format, or mandatory parameters are missing |
|                 | The User is logged in the system as an Admin, Operator, or Viewer |
| Post condition  | An error message is shown                                       |
|      Step#      | Description                                                     |
|        1        | The user attempts to generate statistics without having filled in the required parameters or enters them in an incorrect format |
|        2        | The System displays a message indicating the errors or missing data in the configuration form |


#### Use case 6.4, UC6.4

##### FR6.4 Specific Sensor Outlier Visualization

| Actors Involved  | User                                                           |
| :--------------: | :------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator or Viewer |
|  Post condition  | Visualization of outliers for a specific sensor                  |
| Nominal Scenario | Scenario 6.4.1                                                   |
|     Variants     | NONE                                                             |
|    Exceptions    | Scenario 6.4.2, Scenario 6.4.3, Scenario 6.4.4                   |

##### Scenario 6.4.1

| Scenario 6.4.1 | Successful visualization of outliers for a specific sensor                           |
| :------------: | :-------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer                  |
| Post condition | Visualization of outliers for a specific sensor                                   |
|     Step#      | Description                                                                       |
|       1        | The User enters the code of the network to which the sensor's Gateway belongs     |
|       2        | The User enters the MAC address of the Gateway associated with the sensor         |
|       3        | The User enters the MAC address of the sensor for which to view outliers          |
|       4        | The System checks that the entered network, Gateway and sensor exist              |
|       5        | The System displays the outliers from the measurements of that specific sensor    |

##### Scenario 6.4.2

| Scenario 6.4.2 | Attempted outlier visualization for non-existent sensor              |
| :------------: | :----------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer   |
| Post condition | Error message displayed                                            |
|     Step#      | Description                                                        |
|       1        | The User enters the code of the network to which the sensor's Gateway belongs |
|       2        | The User enters the MAC address of the Gateway associated with the sensor     |
|       3        | The User enters the MAC address of the sensor for which to view outliers      |
|       4        | The System checks that the entered network, Gateway and sensor exist          |
|       5        | The System detects that the entered network, Gateway or sensor does not exist |
|       6        | The System displays an error message with the problem description             |

##### Scenario 6.4.3

| Scenario 6.4.3 | Attempted outlier visualization without proper authentication                        |
| :------------: | :--------------------------------------------------------------------------------- |
|  Precondition  | The User is not logged in                                                          |
| Post condition | Error message displayed                                                            |
|     Step#      | Description                                                                        |
|       1        | The User attempts to view outliers for a specific sensor                           |
|       2        | The System blocks the operation because the User is not authenticated              |
|       3        | The System displays an error message with an explanation                           |

##### Scenario 6.4.4

| Scenario 6.4.4 | Attempted outlier visualization with invalid or incomplete input data    |
| :------------: | :-------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer      |
| Post condition | Error message displayed                                               |
|     Step#      | Description                                                           |
|       1        | The User enters incomplete or invalid data for the network, Gateway, or sensor |
|       2        | The System validates the input data                                   |
|       3        | The System detects that the input data is invalid or incomplete       |
|       4        | The System displays an error message with the problem description     |

---

#### Use case 6.5, UC6.5

##### FR6.5 Visualization of Measurements for a Set of Sensors

| Actors Involved  | User                                                           |
| :--------------: | :------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator or Viewer |
|  Post condition  | Visualization of measurements for a set of sensors               |
| Nominal Scenario | Scenario 6.5.1                                                   |
|     Variants     | Scenario 6.5.5, Scenario 6.5.6                                   |
|    Exceptions    | Scenario 6.5.2, Scenario 6.5.3, Scenario 6.5.4                   |

##### Scenario 6.5.1

| Scenario 6.5.1 | Successful visualization of measurements for a set of sensors                     |
| :------------: | :----------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer               |
| Post condition | Visualization of measurements for a set of sensors                             |
|     Step#      | Description                                                                    |
|       1        | The User enters the code of the network and the set of sensors to view         |
|       2        | The System checks that the network and all sensors in the set exist            |
|       3        | The System displays the measurements for the sensors in the specified set      |

##### Scenario 6.5.2

| Scenario 6.5.2 | Attempted measurements visualization without proper authentication              |
| :------------: | :--------------------------------------------------------------------------------- |
|  Precondition  | The User is not logged in                                                          |
| Post condition | Error message displayed                                                            |
|     Step#      | Description                                                                        |
|       1        | The User attempts to view measurements for a set of sensors                         |
|       2        | The System blocks the operation because the User is not authenticated              |
|       3        | The System displays an error message with an explanation                           |

##### Scenario 6.5.3

| Scenario 6.5.3 | Attempted measurements visualization with non-existent network or sensor       |
| :------------: | :---------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer               |
| Post condition | Error message displayed                                                        |
|     Step#      | Description                                                                    |
|       1        | The User enters the code of the network and the set of sensors to view         |
|       2        | The System checks that the network and all sensors in the set exist            |
|       3        | The System detects that the network or at least one sensor does not exist      |
|       4        | The System displays an error message with the problem description              |

##### Scenario 6.5.4

| Scenario 6.5.4 | Attempted measurements visualization with invalid or incomplete input data    |
| :------------: | :---------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer               |
| Post condition | Error message displayed                                                        |
|     Step#      | Description                                                                    |
|       1        | The User enters incomplete or invalid data for the network or sensors          |
|       2        | The System validates the input data                                            |
|       3        | The System detects that the input data is invalid or incomplete                |
|       4        | The System displays an error message with the problem description              |

##### Scenario 6.5.5

| Scenario 6.5.5 | Visualization of all sensors in the network when empty set is provided           |
| :------------: | :------------------------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer                |
|                | The network exists and contains sensors                                         |
| Post condition | Visualization of measurements for all sensors in the network                    |
|     Step#      | Description                                                                     |
|       1        | The User enters the code of the network but provides an empty set of sensors    |
|       2        | The System checks that the network exists                                       |
|       3        | The System detects that the set is empty and displays measurements for all sensors in the network |

##### Scenario 6.5.6

| Scenario 6.5.6 | Visualization of network with no sensors                                      |
| :------------: | :---------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer               |
|                | The network exists but contains no sensors                                     |
| Post condition | Special message displayed                                                      |
|     Step#      | Description                                                                    |
|       1        | The User enters the code of the network    |
|       2        | The System checks that the network exists                                      |
|       3        | The System detects that there are no sensors in the network                    |
|       4        | The System displays a special message informing that the network has no sensors |
---

#### Use case 6.6, UC6.6

##### FR6.1 Visualizzazione delle statistiche di un insieme di sensori in una network specifica

| Actors involved  | Admin, Operator, Viewer                                                                    |
| :--------------: | :----------------------------------------------------------------------------------------- |
|   Precondition   | L'utente è autenticato nel sistema in un qualunque ruolo                                   |
|                  | La network selezionata esiste nel sistema                                                  |
|  Post condition  | L'utente visualizza le statistiche relative ai sensori richiesti nella network selezionata |
| Nominal Scenario | S6.6.1                                                                                     |
|     Variants     | S6.6.2, S6.6.6                                                                             |
|    Exceptions    | S6.6.3, S6.6.4, S6.6.5                                                                     |

##### Scenario S6.6.1

| Scenario S6.6.1 |                                                                                         |
| :-------------: | :-------------------------------------------------------------------------------------- |
|  Precondition   | L'utente è autenticato nel sistema                                                      |
|                 | La network selezionata esiste nel sistema                                               |
| Post condition  | L'utente visualizza le statistiche dei sensori richiesti                                |
|      Step#      | Descrizione                                                                             |
|        1        | Utente: accede alla sezione "Statistiche" e seleziona la network desiderata             |
|        2        | Utente: seleziona uno o più sensori all’interno della network                           |
|        3        | Sistema: elabora i dati e genera le statistiche (medie, minimi, massimi, grafici, ecc.) |
|        4        | Sistema: mostra le statistiche all’utente                                               |

##### Scenario S6.6.2

| Scenario S6.6.2 |                                                                                              |
| :-------------: | :------------------------------------------------------------------------------------------- |
|  Precondition   | L'utente non seleziona alcun sensore specifico                                               |
| Post condition  | Il sistema mostra le statistiche di tutti i sensori presenti nella network selezionata       |
|      Step#      | Descrizione                                                                                  |
|        1        | Utente: accede alla sezione "Statistiche" e seleziona solo la network senza indicare sensori |
|        2        | Sistema: seleziona automaticamente tutti i sensori associati alla network                    |
|        3        | Sistema: genera e visualizza le statistiche relative a tutti i sensori della rete            |

##### Scenario S6.6.3

| Scenario S6.6.3 |                                                                                                  |
| :-------------: | :----------------------------------------------------------------------------------------------- |
|  Precondition   | L'utente non è autenticato                                                                       |
| Post condition  | Nessuna statistica viene visualizzata                                                            |
|      Step#      | Descrizione                                                                                      |
|        1        | Utente: prova ad accedere alla sezione "Misurazioni" senza essere autenticato                    |
|        2        | Sistema: reindirizza alla schermata di login o mostra un messaggio che richiede l’autenticazione |

##### Scenario S6.6.4

| Scenario S6.6.4 |                                                                                            |
| :-------------: | :----------------------------------------------------------------------------------------- |
|  Precondition   | La network selezionata oppure almeno un sensore nella lista non esiste nel sistema         |
| Post condition  | Nessuna statistica viene mostrata                                                          |
|      Step#      | Descrizione                                                                                |
|        1        | Utente: seleziona una network inesistente o rimossa oppure almeno un sensore non esistente |
|        2        | Sistema: mostra un messaggio di errore che informa che la rete non è stata trovata         |

##### Scenario S6.6.5

| Scenario S6.6.5 |                                                                                                                                          |
| :-------------: | :--------------------------------------------------------------------------------------------------------------------------------------- |
|  Precondition   | I dati di input forniti (es. intervallo temporale) sono inseriti in un formato non standard o incorretto o mancano parametri obbligatori |
| Post condition  | Nessuna statistica viene generata                                                                                                        |
|      Step#      | Descrizione                                                                                                                              |
|        1        | Utente: tenta di generare le statistiche senza completare i parametri richiesti o li inserisce in un formato sbagliato                   |
|        2        | Sistema: mostra un messaggio che indica gli errori o i dati mancanti nel form di configurazione                                          |

##### Scenario S6.6.6

| Scenario S6.6.6 |                                                                                               |
| :-------------: | :-------------------------------------------------------------------------------------------- |
|  Precondition   | L'utente non seleziona alcun sensore specifico                                                |
|                 | La network selezionata non ha sensori associati                                               |
| Post condition  | Nessuna statistica viene mostrata                                                             |
|      Step#      | Descrizione                                                                                   |
|        1        | Utente: accede alla sezione "Statistiche" e seleziona una network priva di sensori            |
|        2        | Sistema: rileva che la network non ha sensori                                                 |
|        3        | Sistema: mostra un messaggio che informa che non ci sono sensori su cui calcolare statistiche |

---

#### Use case 6.7, UC6.7

##### FR6.7 Visualizzazione dei valori anomali (outliers) di un insieme di sensori in una network specifica

| Actors involved  | Admin, Operator, Viewer                                                                        |
| :--------------: | :--------------------------------------------------------------------------------------------- |
|   Precondition   | L'utente è autenticato nel sistema                                                             |
|                  | La network selezionata esiste nel sistema                                                      |
|  Post condition  | L'utente visualizza i valori anomali rilevati per i sensori selezionati nella rete specificata |
| Nominal Scenario | S6.7.1                                                                                         |
|     Variants     | S6.7.2, S6.7.6                                                                                 |
|    Exceptions    | S6.7.3, S6.7.4, S6.7.5                                                                         |

##### Scenario S6.7.1

| Scenario S6.7.1 |                                                                              |
| :-------------: | :--------------------------------------------------------------------------- |
|  Precondition   | L'utente è autenticato nel sistema                                           |
|                 | La network selezionata esiste nel sistema                                    |
| Post condition  | L'utente visualizza i valori anomali dei sensori selezionati                 |
|      Step#      | Descrizione                                                                  |
|        1        | Utente: accede alla sezione "Misurazioni" e seleziona la network desiderata  |
|        2        | Utente: seleziona uno o più sensori da analizzare                            |
|        3        | Sistema: analizza i dati e individua eventuali valori anomali (fuori soglia) |
|        4        | Sistema: mostra all’utente i valori anomali trovati                          |

##### Scenario S6.7.2

| Scenario S6.7.2 |                                                                                    |
| :-------------: | :--------------------------------------------------------------------------------- |
|  Precondition   | L'utente non seleziona alcun sensore specifico                                     |
| Post condition  | Il sistema mostra gli outlier relativi a tutti i sensori della network selezionata |
|      Step#      | Descrizione                                                                        |
|        1        | Utente: seleziona solo la network e lascia vuota la selezione dei sensori          |
|        2        | Sistema: include automaticamente tutti i sensori associati alla network            |
|        3        | Sistema: analizza e visualizza i valori anomali per tutti i sensori della rete     |

##### Scenario S6.7.3

| Scenario S6.7.3 |                                                                           |
| :-------------: | :------------------------------------------------------------------------ |
|  Precondition   | L'utente non è autenticato                                                |
| Post condition  | Nessuna informazione viene mostrata                                       |
|      Step#      | Descrizione                                                               |
|        1        | Utente: prova ad accedere alla sezione "Misurazioni" senza autenticazione |
|        2        | Sistema: blocca l’accesso e reindirizza alla schermata di login           |

##### Scenario S6.7.4

| Scenario S6.7.4 |                                                                                                      |
| :-------------: | :--------------------------------------------------------------------------------------------------- |
|  Precondition   | La network selezionata oppure almeno un sensore nella lista non esiste nel sistema                   |
| Post condition  | Nessun valore anomalo viene visualizzato                                                             |
|      Step#      | Descrizione                                                                                          |
|        1        | Utente: seleziona una network inesistente o rimossa oppure almeno un sensore non esistente o rimosso |
|        2        | Sistema: mostra un messaggio di errore che indica che la rete non è stata trovata                    |

##### Scenario S6.7.5

| Scenario S6.7.5 |                                                                                                    |
| :-------------: | :------------------------------------------------------------------------------------------------- |
|  Precondition   | I dati inseriti per la ricerca degli outlier sono incompleti o non validi                          |
| Post condition  | Nessuna analisi viene effettuata                                                                   |
|      Step#      | Descrizione                                                                                        |
|        1        | Utente: compila il form con dati errati o mancanti                                                 |
|        2        | Sistema: mostra un messaggio di errore che chiede di correggere o completare i parametri necessari |

##### Scenario S6.7.6

| Scenario S6.7.6 |                                                                                                      |
| :-------------: | :--------------------------------------------------------------------------------------------------- |
|  Precondition   | L'utente non seleziona alcun sensore specifico                                                       |
|                 | La network selezionata non ha sensori associati                                                      |
| Post condition  | Nessun valore anomalo viene mostrato                                                                 |
|      Step#      | Descrizione                                                                                          |
|        1        | Utente: accede alla sezione "Misurazioni" e seleziona una network priva di sensori                   |
|        2        | Sistema: rileva che la network non ha sensori da analizzare                                          |
|        3        | Sistema: mostra un messaggio che informa che non è possibile calcolare outlier in assenza di sensori |

---

## Glossary

\<use UML class diagram to define important terms, or concepts in the domain of the application, and their relationships>

\<concepts must be used consistently all over the document, ex in use cases, requirements etc>

## System Design

\<describe here system design>

\<must be consistent with Context diagram>

## Deployment Diagram

\<describe here deployment diagram >
