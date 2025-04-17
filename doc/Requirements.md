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

| **Actors** | **Physical Interface** | **Logical Interface** |
|------------|------------------------|------------------------|
| Admin | PC | GUI |
| Operator | PC | GUI |
| Viewer | PC | GUI |
| Gateway | Network interface | Internet |

## Stories and personas

\<A Persona is a realistic impersonation of an actor. Define here a few personas and describe in plain text how a persona interacts with the system>

\<Persona is-an-instance-of actor>

\<stories will be formalized later as scenarios in use cases>

### Persona 1: 43-year-old man, municipal geologist, nature lover

- As a municipal geologist, I want to receive an alert when a sensor detects outliers, so that I can intervene immediately to prevent irreparable damage.

### Persona 2: 35-year-old woman, ski resort manager, technology enthusiast

- As a ski resort manager, I want to receive notifications when the temperature deviates from the ideal threshold, so that I can ensure the quality of the slopes.

### Persona 3: 48-year-old woman, historical buildings maintenance manager, loves art and photography

- As a maintenance manager, I want to access the status of all sensors installed on historical buildings, so that I can have an overview of the buildings' condition.

### Persona 4: 39-year-old man, safety manager at a construction company

- As a safety manager, I want to be able to view the history of anomalies that have occurred at a specific construction site, so that I can identify recurring patterns and prevent accidents.

## Functional and non functional requirements

### Functional Requirements

| Requirement Code                                         | Description                                                                                                                |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| FR1                                                      | The user must be able to login                                                                                             |
| &nbsp;&nbsp;&nbsp;&nbsp;FR1.1                            | The system must generate a token after a successful login                                                                  |
| &nbsp;&nbsp;&nbsp;&nbsp;FR1.2                            | The system must send the generated token in the header of all requests from the authenticated user                         |
| FR2                                                      | The system must manage users                                                                                               |
| &nbsp;&nbsp;&nbsp;&nbsp;FR2.1                            | The admin must be able to register a new user                                                                              |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;FR2.1.1  | The system must allow the selection of user privileges through profiles: ADMIN, OPERATOR, VIEWER                           |
| &nbsp;&nbsp;&nbsp;&nbsp;FR2.2                            | The admin must be able to view the list of all registered users                                                            |
| &nbsp;&nbsp;&nbsp;&nbsp;FR2.3                            | The admin must be able to view a user's data                                                                               |
| &nbsp;&nbsp;&nbsp;&nbsp;FR2.4                            | The admin must be able to delete a user                                                                                    |
| FR3                                                      | The system must manage networks                                                                                            |
| &nbsp;&nbsp;&nbsp;&nbsp;FR3.1                            | The user must be able to create a network                                                                                  |
| &nbsp;&nbsp;&nbsp;&nbsp;FR3.2                            | The user must be able to delete a network                                                                                  |
| &nbsp;&nbsp;&nbsp;&nbsp;FR3.3                            | The user must be able to modify a network                                                                                  |
| &nbsp;&nbsp;&nbsp;&nbsp;FR3.4                            | The user must be able to view details of a network                                                                         |
| &nbsp;&nbsp;&nbsp;&nbsp;FR3.5                            | The user must be able to view all networks                                                                                 |
| FR4                                                      | The system must manage gateways                                                                                            |
| &nbsp;&nbsp;&nbsp;&nbsp;FR4.1                            | The user must be able to create a gateway in a specific network                                                            |
| &nbsp;&nbsp;&nbsp;&nbsp;FR4.2                            | The user must be able to delete a gateway                                                                                  |
| &nbsp;&nbsp;&nbsp;&nbsp;FR4.3                            | The user must be able to modify a gateway                                                                                  |
| &nbsp;&nbsp;&nbsp;&nbsp;FR4.4                            | The user must be able to view the details of a gateway                                                                     |
| &nbsp;&nbsp;&nbsp;&nbsp;FR4.5                            | The user must be able to view all gateways in a specific network                                                           |
| FR5                                                      | The system must manage sensors                                                                                             |
| &nbsp;&nbsp;&nbsp;&nbsp;FR5.1                            | The user must be able to create a sensor in a specific gateway                                                             |
| &nbsp;&nbsp;&nbsp;&nbsp;FR5.2                            | The user must be able to delete a sensor                                                                                   |
| &nbsp;&nbsp;&nbsp;&nbsp;FR5.3                            | The user must be able to modify a sensor                                                                                   |
| &nbsp;&nbsp;&nbsp;&nbsp;FR5.4                            | The user must be able to view the details of a sensor                                                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;FR5.5                            | The user must be able to display all sensors in a specific gateway                                                         |
| FR6                                                      | The system must manage measurements                                                                                        |
| &nbsp;&nbsp;&nbsp;&nbsp;FR6.1                            | The user must be able to save the measurement of a specific sensor                                                         |
| &nbsp;&nbsp;&nbsp;&nbsp;FR6.2                            | The user must be able to view the measurements of a specific sensor                                                        |
| &nbsp;&nbsp;&nbsp;&nbsp;FR6.3                            | The user must be able to view the statistics of a specific sensor                                                          |
| &nbsp;&nbsp;&nbsp;&nbsp;FR6.4                            | The user must be able to view the outliers of a specific sensor                                                            |
| &nbsp;&nbsp;&nbsp;&nbsp;FR6.5                            | The user must be able to view the measurements of a set of sensors in a specific network                                   |
| &nbsp;&nbsp;&nbsp;&nbsp;FR6.6                            | The user must be able to view the statistics of a set of sensors in a specific network                                     |
| &nbsp;&nbsp;&nbsp;&nbsp;FR6.7                            | The user must be able to view the outliers of a set of sensors in a specific network                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;FR6.8                            | The system must be able to convert measurement timestamps to the required format                                           |
| &nbsp;&nbsp;&nbsp;&nbsp;FR6.9                            | The system must be able to convert timestamps back to the local timezone of the user requesting the view                   |
| &nbsp;&nbsp;&nbsp;&nbsp;FR6.10                           | The system must be able to calculate the average (μ) of measurements within a specific time period                         |
| &nbsp;&nbsp;&nbsp;&nbsp;FR6.11                           | The system must be able to calculate the variance (σ) of measurements within a specific time period                        |
| &nbsp;&nbsp;&nbsp;&nbsp;FR6.12                           | The system must be able to calculate limits (lower and upper) beyond which a value is considered an outlier                |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;FR6.12.1 | The upper threshold must be calculated as upperThreshold = μ + 2σ                                                          |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;FR6.12.2 | The lower threshold must be calculated as lowerThreshold = μ - 2σ                                                          |
| &nbsp;&nbsp;&nbsp;&nbsp;FR6.13                           | The system must be able to flag as an outlier any measurement value that is above the upper limit or below the lower limit |

## Authorizations

| Description                          | ADMIN | OPERATOR | VIEWER |
| ------------------------------------ | ----- | -------- | ------ |
| Login                                | X     | X        | X      |
| User Registration                    | X     |          |        |
| View all users                       | X     |          |        |
| View user                            | X     |          |        |
| Delete user                          | X     |          |        |
| Create network                       | X     | X        |        |
| View all networks                    | X     | X        | X      |
| View network                         | X     | X        | X      |
| Delete network                       | X     | X        |        |
| Modify network                       | X     | X        |        |
| Create gateway in a network          | X     | X        |        |
| Delete gateway                       | X     | X        |        |
| Modify gateway                       | X     | X        |        |
| View gateway                         | X     | X        | X      |
| View all gateways in a network       | X     | X        | X      |
| Create sensor in a gateway           | X     | X        |        |
| Delete sensor                        | X     | X        |        |
| Modify sensor                        | X     | X        |        |
| View sensor                          | X     | X        | X      |
| View all sensors in a gateway        | X     | X        | X      |
| Create measurement for a sensor      | X     | X        |        |
| View measurements of a sensor        | X     | X        | X      |
| View statistics of a sensor          | X     | X        | X      |
| View outliers of a sensor            | X     | X        | X      |
| View measurements of sets of sensors | X     | X        | X      |
| View statistics of sets of sensors   | X     | X        | X      |
| View outliers of sets of sensors     | X     | X        | X      |

### Non Functional Requirements

| Type            | Requirement Code | Description                                                                                                                               | Related to |
| --------------- | ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| **Reliability** | NFR1             | The maximum number of measurements lost by a sensor, in a year, must not be greater than six                                              | FR6        |
| **Security**    | NFR2             | Each user type can access only the data and functionalities permitted to them                                                             | FR1        |
| **Portability** | NFR3             | The system must be structured in a modular way, allowing the use of each module individually                                              | All        |
| **Portability** | NFR4             | The browser application must be compatible with the following browsers: Chrome, Firefox, Safari, Edge, Opera                              | All        |
| **Domain**      | NFR5             | All dates managed by the system must be represented according to the ISO 8601 standard, including the local time zone                     | FR6        |
| **Domain**      | NFR6             | During data retrieval, the timestamp of measurements is received in UTC                                                                   | FR6        |
| **Domain**      | NFR7             | The units of measurement for the measurements taken are expressed according to the international system of units                          | FR6        |
| **Efficiency**  | NFR8             | New sensor measurement data is received every 10 minutes                                                                                  | FR6        |
| **Efficiency**  | NFR9             | The application must complete/respond to the various user requests within 1 second (excluding network problems), ensuring quick responses | All        |
| **Usability**   | NFR10            | Sensor identification must be done through their unique MAC address                                                                       | FR5        |
| **Usability**   | NFR11            | Gateway identification must be done through their unique MAC address                                                                      | FR4        |
| **Usability**   | NFR12            | Network identification must be done through an alphanumeric code                                                                          | FR3        |
| **Usability**   | NFR13            | Errors in one module must not compromise the functioning of other modules                                                                 | All        |

## Use case diagram and use cases

### Use case diagram

\<define here UML Use case diagram UCD summarizing all use cases, and their relationships>

\<next describe here each use case in the UCD>

#### Use case 1, UC1

##### FR1 Login

| Actors involved  | User                                         |
| :--------------: | :------------------------------------------- |
|   Precondition   | The User is on the login page                |
|                  | The User is already registered in the system |
|  Post condition  | User is authenticated into the system        |
| Nominal Scenario | S1.1                                         |
|     Variants     | NONE                                         |
|    Exceptions    | S1.2, S1.3                                   |

##### Scenario 1.1

\<describe here scenarios instances of UC1>

\<a scenario is a sequence of steps that corresponds to a particular execution of one use case>

\<a scenario is a more formal description of a story>

\<only relevant scenarios should be described>

| Scenario S1.1  | Successful Login                                          |
| :------------: | :-------------------------------------------------------- |
|  Precondition  | The User is on the login page                             |
|                | The User is already registered in the system              |
| Post condition | User is authenticated into the system                     |
|                | User is redirected to the homepage                        |
|     Step#      | Description                                               |
|       1        | The User enters valid credentials (username and password) |
|       2        | The User submits the login form                           |
|       3        | The System validates the credentials                      |
|       4        | The System grants access to the user                      |
|       5        | The System redirects the user to the homepage             |
|       6        | The System displays a welcome message                     |

###### Scenario 1.2

| Scenario S1.2  | Wrong Credentials                                                   |
| :------------: | :------------------------------------------------------------------ |
|  Precondition  | The User is on the login page                                       |
|                | The User is already registered in the system                        |
| Post condition | An error message is shown                                           |
|     Step#      | Description                                                         |
|       1        | The User enters incorrect credentials                               |
|       2        | The User submits the login form                                     |
|       3        | The System validates the credentials                                |
|       4        | The System denies access to the user                                |
|       5        | The System keeps the user on the login page                         |
|       6        | The System displays an error message indicating invalid credentials |

###### Scenario 1.3

| Scenario S1.3  | Invalid or Incomplete Input                                        |
| :------------: | :----------------------------------------------------------------- |
|  Precondition  | The User is on the login page                                      |
|                | The User is already registered in the system                       |
| Post condition | An error message is shown                                          |
|     Step#      | Description                                                        |
|       1        | The User submits the login form with missing or invalid data       |
|       2        | The System detects the invalid input                               |
|       3        | The System keeps the user on the login page                        |
|       4        | The System highlights the fields with errors                       |
|       5        | The System displays specific error messages for each invalid field |

---

#### Use case 2.1, UC2.1

##### FR2.1 User Creation

| Actors involved  | Admin                             |
| :--------------: | :-------------------------------- |
|   Precondition   | The Admin is logged in the system |
|  Post condition  | New User is created in the system |
| Nominal Scenario | S2.1.1                            |
|     Variants     | NONE                              |
|    Exceptions    | S2.1.2, S2.1.3, S2.1.4            |

##### Scenario 2.1.1

| Scenario S2.1.1 | Successful User Creation                             |
| :-------------: | :--------------------------------------------------- |
|  Precondition   | The Admin is logged in the system                    |
| Post condition  | New User is created in the system                    |
|                 | A confirmation message is shown                      |
|      Step#      | Description                                          |
|        1        | The Admin requests to create a new User              |
|        2        | The System prompts for the required user information |
|        3        | The Admin provides the requested information         |
|        4        | The System validates the data: all data is valid     |
|        5        | The System creates the new User                      |
|        6        | The System shows a confirmation message              |

##### Scenario 2.1.2

| Scenario S2.1.2 | Invalid or Incomplete Data                                          |
| :-------------: | :------------------------------------------------------------------ |
|  Precondition   | The Admin is logged in the system                                   |
| Post condition  | An error message is shown                                           |
|      Step#      | Description                                                         |
|        1        | The Admin requests to create a new User                             |
|        2        | The System prompts for the required user information                |
|        3        | The Admin provides information that is incomplete or invalid        |
|        4        | The System validates the data: at least one invalid parameter found |
|        5        | The System shows an error message with an explanation               |

---

##### Scenario S2.1.3

| Scenario S2.1.3 | User Already Exists                                              |
| :-------------: | :--------------------------------------------------------------- |
|  Precondition   | The Admin is logged in the system                                |
|                 | A User with the same username/email already exists in the system |
| Post condition  | An error message is shown                                        |
|      Step#      | Description                                                      |
|        1        | The Admin requests to create a new User                          |
|        2        | The System prompts for the required user information             |
|        3        | The Admin provides the requested information                     |
|        4        | The System validates the data: username/email already in use     |
|        5        | The System shows an error message with an explanation            |

##### Scenario S2.1.4

| Scenario S2.1.4 | User Creation Without Proper Authentication                    |
| :-------------: | :------------------------------------------------------------- |
|  Precondition   | The User is not logged in or does not have Admin rights        |
| Post condition  | An error message is shown                                      |
|      Step#      | Description                                                    |
|        1        | The User attempts to create a new User                         |
|        2        | The System blocks the operation due to insufficient privileges |
|        3        | The System shows an error message with an explanation          |

---

#### Use case 2.2, UC2.2

##### FR2.2 User List

| Actors involved  | Admin, Operator                            |
| :--------------: | :----------------------------------------- |
|   Precondition   | The Admin/Operator is logged in the system |
|  Post condition  | The list of all users is displayed         |
| Nominal Scenario | S2.2.1                                     |
|     Variants     | NONE                                       |
|    Exceptions    | S2.2.2                                     |

##### Scenario S2.2.1

| Scenario S2.2.1 | Successful Viewing of All Users                       |
| :-------------: | :---------------------------------------------------- |
|  Precondition   | The Admin/Operator is logged in the system            |
| Post condition  | The list of all users is displayed                    |
|      Step#      | Description                                           |
|        1        | The Admin/Operator requests to view all users         |
|        2        | The System retrieves the users data from the database |
|        3        | The System displays the list of all users             |

##### Scenario S2.2.2

| Scenario S2.2.2 | View All Users Without Proper Authentication                     |
| :-------------: | :--------------------------------------------------------------- |
|  Precondition   | The User is not logged in or does not have Admin/Operator rights |
| Post condition  | An error message is shown                                        |
|      Step#      | Description                                                      |
|        1        | The User attempts to view all users                              |
|        2        | The System blocks the operation due to insufficient privileges   |
|        3        | The System shows an error message with an explanation            |

---

#### Use case 2.3, UC2.3

##### FR2.3 User Details

| Actors involved  | Admin                                    |
| :--------------: | :--------------------------------------- |
|   Precondition   | The Admin is logged in the system        |
|  Post condition  | The requested user details are displayed |
| Nominal Scenario | S2.3.1                                   |
|     Variants     | NONE                                     |
|    Exceptions    | S2.3.2, S2.3.3                           |

##### Scenario S2.3.1

| Scenario S2.3.1 | Successful Viewing of a Single User                   |
| :-------------: | :---------------------------------------------------- |
|  Precondition   | The Admin is logged in the system                     |
|                 | The requested user exists in the system               |
| Post condition  | The user details are displayed                        |
|      Step#      | Description                                           |
|        1        | The Admin requests to view a specific user            |
|        2        | The System retrieves the user data from the database  |
|        3        | The System displays the details of the requested user |

##### Scenario S2.3.2

| Scenario S2.3.2 | Non-existent User                                     |
| :-------------: | :---------------------------------------------------- |
|  Precondition   | The Admin is logged in the system                     |
|                 | The requested user does not exist in the system       |
| Post condition  | An error message is shown                             |
|      Step#      | Description                                           |
|        1        | The Admin requests to view a specific user            |
|        2        | The System attempts to retrieve the user data         |
|        3        | The System cannot find the requested user             |
|        4        | The System shows an error message with an explanation |

##### Scenario S2.3.3

| Scenario S2.3.3 | View User Without Proper Authentication                        |
| :-------------: | :------------------------------------------------------------- |
|  Precondition   | The User is not logged in or does not have Admin rights        |
| Post condition  | An error message is shown                                      |
|      Step#      | Description                                                    |
|        1        | The User attempts to view a specific user                      |
|        2        | The System blocks the operation due to insufficient privileges |
|        3        | The System shows an error message with an explanation          |

---

#### Use case 2.4, UC2.4

##### FR2.4 Delete User

| Actors involved  | Admin                                         |
| :--------------: | :-------------------------------------------- |
|   Precondition   | The Admin is logged in the system             |
|  Post condition  | The specified user is deleted from the system |
| Nominal Scenario | S2.4.1                                        |
|     Variants     | NONE                                          |
|    Exceptions    | S2.4.2, S2.4.3                                |

##### Scenario S2.4.1

| Scenario S2.4.1 | Successful User Deletion                      |
| :-------------: | :-------------------------------------------- |
|  Precondition   | The Admin is logged in the system             |
|                 | The specified user exists in the system       |
| Post condition  | The user is deleted from the system           |
|                 | A confirmation message is shown               |
|      Step#      | Description                                   |
|        1        | The Admin requests to delete a specific user  |
|        2        | The System asks for confirmation              |
|        3        | The Admin confirms the deletion               |
|        4        | The System deletes the user from the database |
|        5        | The System shows a confirmation message       |

##### Scenario S2.4.2

| Scenario S2.4.2 | Non-existent User                                     |
| :-------------: | :---------------------------------------------------- |
|  Precondition   | The Admin is logged in the system                     |
|                 | The specified user does not exist in the system       |
| Post condition  | An error message is shown                             |
|      Step#      | Description                                           |
|        1        | The Admin requests to delete a specific user          |
|        2        | The System attempts to locate the user                |
|        3        | The System cannot find the requested user             |
|        4        | The System shows an error message with an explanation |

##### Scenario S2.4.3

| Scenario S2.4.3 | Delete User Without Proper Authentication                      |
| :-------------: | :------------------------------------------------------------- |
|  Precondition   | The User is not logged in or does not have Admin rights        |
| Post condition  | An error message is shown                                      |
|      Step#      | Description                                                    |
|        1        | The User attempts to delete a specific user                    |
|        2        | The System blocks the operation due to insufficient privileges |
|        3        | The System shows an error message with an explanation          |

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

| Scenario S3.1.1 | Creation of a new network                                                   |
| :-------------: | :-------------------------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin or an Operator                 |
| Post condition  | New Network registered in the system                                        |
|                 | A confirmation message is shown                                             |
|      Step#      | Description                                                                 |
|        1        | The User requests to register a new Network                                 |
|        2        | The System prompts the user for: code, name, and description of the Network |
|        3        | The User provides the requested information                                 |
|        4        | The System validates the data: all data is valid                            |
|        5        | The System creates the new Network                                          |
|        6        | The System shows a confirmation message                                     |

##### Scenario S3.1.2

| Scenario S3.1.2 | Attempted Network creation with invalid data                                |
| :-------------: | :-------------------------------------------------------------------------- |
|  Precondition   | The User is logged in the System as an Admin or an Operator                 |
|                 | The input data is invalid or incomplete                                     |
| Post condition  | An error message is shown                                                   |
|      Step#      | Description                                                                 |
|        1        | The User requests to register a new Network                                 |
|        2        | The System prompts the user for: code, name, and description of the Network |
|        3        | The User provides the requested information                                 |
|        4        | The System validates the data: at least one invalid parameter found         |
|        5        | The System shows an error message with an explanation                       |

##### Scenario S3.1.3

| Scenario S3.1.3 | Attempted Network creation with a code already in use                                        |
| :-------------: | :------------------------------------------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin or an Operator                                  |
|                 | At least one Network exists in the system                                                    |
| Post condition  | An error message is shown                                                                    |
|      Step#      | Description                                                                                  |
|        1        | The User requests to register a new Network                                                  |
|        2        | The System prompts the user for: code, name, and description of the Network                  |
|        3        | The User provides the requested information                                                  |
|        4        | The System validates the data: a Network with the provided code already exists in the system |
|        5        | The System shows an error message with an explanation                                        |

##### Scenario S3.1.4

| Scenario S3.1.4 | Attempted Network creation without proper authentication                                                      |
| :-------------: | :------------------------------------------------------------------------------------------------------------ |
|  Precondition   | The User is not logged in or is logged as a Viewer                                                            |
| Post condition  | An error message is shown                                                                                     |
|      Step#      | Description                                                                                                   |
|        1        | The User requests to register a new Network                                                                   |
|        2        | The System detects that the User does not have the necessary authorization to perform the requested operation |
|        3        | The System shows an error message with an explanation                                                         |

#### Use case 3.2, Network elimination (UC3.2)

| Actors involved  | User                                                        |
| :--------------: | :---------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator |
|                  | At least one Network exists in the system                   |
|  Post condition  | Network removed from the system                             |
| Nominal Scenario | S3.2.1                                                      |
|     Variants     | S3.2.2                                                      |
|    Exceptions    | S3.2.3, S3.2.4                                              |

##### Scenario S3.2.1

| Scenario S3.2.1 | Network deletion with cascade deletion of gateways                                                                                            |
| :-------------: | :-------------------------------------------------------------------------------------------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin or an Operator                                                                                   |
|                 | The Network to be deleted exists in the system                                                                                                |
|                 | The Network has at least one Gateway associated with it                                                                                       |
| Post condition  | Network and its associated Gateways successfully deleted                                                                                      |
|      Step#      | Description                                                                                                                                   |
|        1        | The User requests to delete a Network, with cascade deletion option                                                                           |
|        2        | The System checks the existence of the Network through its unique code. The requested Network exists in the system.                           |
|        3        | The System displays a confirmation warning containing the list of all Gateways associated with the Network that will be deleted along with it |
|        4        | The User confirms the operation                                                                                                               |
|        5        | The System deletes the Network and the corresponding Gateways from the system                                                                 |
|        6        | The System notifies the User of the successful deletion                                                                                       |

##### Scenario S3.2.2

| Scenario S3.2.2 | Empty Network deletion                                                                                              |
| :-------------: | :------------------------------------------------------------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin or an Operator                                                         |
|                 | The Network to be deleted exists in the system                                                                      |
|                 | The Network has no associated Gateways                                                                              |
| Post condition  | Network successfully deleted                                                                                        |
|      Step#      | Description                                                                                                         |
|        1        | The User requests to delete a Network                                                                               |
|        2        | The System checks the existence of the Network through its unique code. The requested Network exists in the system. |
|        3        | The System displays a confirmation warning                                                                          |
|        4        | The User confirms the operation                                                                                     |
|        5        | The System deletes the Network from the system                                                                      |
|        6        | The System notifies the User of the successful deletion                                                             |

##### Scenario S3.2.3

| Scenario S3.2.3 | Attempted Network deletion with incorrect code                                                                                 |
| :-------------: | :----------------------------------------------------------------------------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin or an Operator                                                                    |
| Post condition  | An error message is shown                                                                                                      |
|      Step#      | Description                                                                                                                    |
|        1        | The User requests to delete a Network                                                                                          |
|        2        | The System checks the existence of the Network through its unique code. No Network in the system is associated with that code. |
|        3        | The System shows an error message with an explanation                                                                          |

##### Scenario S3.2.4

| Scenario S3.2.4 | Attempted Network deletion without authorization                                                              |
| :-------------: | :------------------------------------------------------------------------------------------------------------ |
|  Precondition   | The User is not logged in or is logged as a Viewer                                                            |
| Post condition  | An error message is shown                                                                                     |
|      Step#      | Description                                                                                                   |
|        1        | The User requests to delete a Network                                                                         |
|        2        | The System detects that the User does not have the necessary authorization to perform the requested operation |
|        3        | The System shows an error message with an explanation                                                         |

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

| Scenario S3.3.1 | Modification of a Network                                                                                           |
| :-------------: | :------------------------------------------------------------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin or an Operator                                                         |
|                 | The Network to be modified exists in the system                                                                     |
| Post condition  | Network correctly modified                                                                                          |
|      Step#      | Description                                                                                                         |
|        1        | The User requests to modify a Network                                                                               |
|        2        | The System checks the existence of the Network through its unique code. The requested Network exists in the system. |
|        3        | The System prompts the User for the data to be modified, pre-loading the existing data.                             |
|        4        | The User confirms the operation                                                                                     |
|        5        | The System validates the data: all data is valid                                                                    |
|        6        | The System modifies the corresponding Network                                                                       |
|        7        | The System notifies the User of the successful modification                                                         |

##### Scenario S3.3.2

| Scenario S3.3.2 | Attempted Network modification with invalid data                                                                    |
| :-------------: | :------------------------------------------------------------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin or an Operator                                                         |
|                 | The Network to be modified exists in the system                                                                     |
| Post condition  | An error message is shown                                                                                           |
|      Step#      | Description                                                                                                         |
|        1        | The User requests to modify a Network                                                                               |
|        2        | The System checks the existence of the Network through its unique code. The requested Network exists in the system. |
|        3        | The System prompts the User for the data to be modified, pre-loading the existing data.                             |
|        4        | The User confirms the operation                                                                                     |
|        5        | The System validates the data: at least one invalid parameter found                                                 |
|        6        | The System shows an error message with an explanation                                                               |

##### Scenario S3.3.3

| Scenario S3.3.3 | Attempted Network modification with a code already in use                                                           |
| :-------------: | :------------------------------------------------------------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin or an Operator                                                         |
|                 | The Network to be modified exists in the system                                                                     |
| Post condition  | An error message is shown                                                                                           |
|      Step#      | Description                                                                                                         |
|        1        | The User requests to modify a Network                                                                               |
|        2        | The System checks the existence of the Network through its unique code. The requested Network exists in the system. |
|        3        | The System prompts the User for the data to be modified, pre-loading the existing data.                             |
|        4        | The User confirms the operation                                                                                     |
|        5        | The System validates the data: a Network with the provided code already exists in the system.                       |
|        6        | The System shows an error message with an explanation                                                               |

##### Scenario S3.3.4

| Scenario S3.3.4 | Attempted Network modification with incorrect code                                                                             |
| :-------------: | :----------------------------------------------------------------------------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin or an Operator                                                                    |
| Post condition  | An error message is shown                                                                                                      |
|      Step#      | Description                                                                                                                    |
|        1        | The User requests to modify a Network                                                                                          |
|        2        | The System checks the existence of the Network through its unique code. No Network in the system is associated with that code. |
|        3        | The System shows an error message with an explanation                                                                          |

##### Scenario S3.3.5

| Scenario S3.3.5 | Attempted Network modification without authorization                                                          |
| :-------------: | :------------------------------------------------------------------------------------------------------------ |
|  Precondition   | The User is not logged in or is logged as a Viewer                                                            |
| Post condition  | An error message is shown                                                                                     |
|      Step#      | Description                                                                                                   |
|        1        | The User requests to modify a Network                                                                         |
|        2        | The System detects that the User does not have the necessary authorization to perform the requested operation |
|        3        | The System shows an error message with an explanation                                                         |

#### Use case 3.4, View network details (UC3.4)

| Actors involved  | User                                                              |
| :--------------: | :---------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator, or Viewer |
|                  | At least one Network exists in the system                         |
|  Post condition  | Network details displayed                                         |
| Nominal Scenario | S3.4.1                                                            |
|     Variants     | NONE                                                              |
|    Exceptions    | S3.4.2, S3.4.3                                                    |

##### Scenario S3.4.1

| Scenario S3.4.1 | Visualize a single Network                                                                                                                              |
| :-------------: | :------------------------------------------------------------------------------------------------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin, Operator or Viewer                                                                                        |
|                 | The Network to be visualized exists in the system                                                                                                       |
| Post condition  | Network details displayed                                                                                                                               |
|      Step#      | Description                                                                                                                                             |
|        1        | The User requests to visualize a Network                                                                                                                |
|        2        | The System checks the existence of the Network through its unique code. The requested Network exists in the system.                                     |
|        3        | The System displays the Network data, also showing details related to the Gateways associated with it and the Sensors connected to each Gateway present |

##### Scenario S3.4.2

| Scenario S3.4.2 | Attempt to visualize Network with wrong code                                                                                   |
| :-------------: | :----------------------------------------------------------------------------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin, Operator or Viewer                                                               |
| Post condition  | An error message is shown                                                                                                      |
|      Step#      | Description                                                                                                                    |
|        1        | The User requests to visualize a Network                                                                                       |
|        2        | The System checks the existence of the Network through its unique code. No Network in the system is associated with that code. |
|        3        | The System shows an error message with an explanation                                                                          |

##### Scenario S3.4.3

| Scenario S3.4.3 | Attempted to visualize Network without authentication                                                                                                  |
| :-------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------- |
|  Precondition   | The User is not authenticated                                                                                                                          |
| Post condition  | An error message is shown                                                                                                                              |
|      Step#      | Description                                                                                                                                            |
|        1        | The User requests to view a Network                                                                                                                    |
|        2        | The System detects that the User is not authenticated in the system, so he doesn't have the necessary authorization to perform the requested operation |
|        3        | The System shows an error message with an explanation                                                                                                  |

#### Use case 3.5, Visualize all the Networks (UC3.5)

| Actors involved  | User                                                              |
| :--------------: | :---------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator, or Viewer |
|                  | At least one Network exists in the system                         |
|  Post condition  | All Networks displayed                                            |
| Nominal Scenario | S3.5.1                                                            |
|     Variants     | S3.5.2                                                            |
|    Exceptions    | S3.5.3                                                            |

##### Scenario S3.5.1

| Scenario S3.5.1 | Visualize all Networks                                                                                          |
| :-------------: | :-------------------------------------------------------------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin, Operator, or Viewer                                               |
|                 | At least one Network exists in the system                                                                       |
| Post condition  | List of all existing Networks displayed                                                                         |
|      Step#      | Description                                                                                                     |
|        1        | The User requests to visualize all Networks                                                                     |
|        2        | The System retrieves the complete list of Networks present in the system                                        |
|        3        | The System displays the complete list of Networks, with potential details about associated Gateways and Sensors |

##### Scenario S3.5.2

| Scenario S3.5.2 | Attempted to visualize all Networks with no Networks registered in the system |
| :-------------: | :---------------------------------------------------------------------------- |
|  Precondition   | The User is logged in the system with any role                                |
|                 | The system has no registered Networks                                         |
| Post condition  | A notification is displayed                                                   |
|      Step#      | Description                                                                   |
|        1        | The User requests to visualize all Networks                                   |
|        2        | The System finds no Networks in the system                                    |
|        3        | The System displays a message informing about the absence of Networks         |

##### Scenario S3.5.3

| Scenario S3.5.3 | Attempted viewing of all Networks without authorization                                                                                                |
| :-------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------- |
|  Precondition   | The User is not authenticated                                                                                                                          |
| Post condition  | An error message is shown                                                                                                                              |
|      Step#      | Description                                                                                                                                            |
|        1        | The User requests to view all Networks                                                                                                                 |
|        2        | The System detects that the User is not authenticated in the system, so he doesn't have the necessary authorization to perform the requested operation |
|        3        | The System shows an error message with an explanation                                                                                                  |

#### Use case 4.1, UC4.1

##### FR4.1 Creation of gateway given a network

| Actors involved  | User                                                        |
| :--------------: | :---------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator |
|                  | The Network exists in the specified path                    |
|  Post condition  | New Gateway created for the specified network               |
| Nominal Scenario | S4.1.1                                                      |
|     Variants     | NONE                                                        |
|    Exceptions    | S4.1.2, S4.1.3, S4.1.4, S4.1.5                              |

##### Scenario 4.1.1

| Scenario S4.1.1 | Creation of a new gateway                                   |
| :-------------: | :---------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin or an Operator |
|                 | The Network exists in the specified path                    |
| Post condition  | New Gateway created for the specified network               |
|                 | A confirmation message is shown                             |
|      Step#      | Description                                                 |
|        1        | The User requests to register a new Gateway                 |
|        2        | The System prompts the user for the required information    |
|        3        | The User provides the requested information                 |
|        4        | The System validates the data: all data is valid            |
|        5        | The System creates the new gateway                          |
|        6        | The System shows a confirmation message                     |

##### Scenario 4.1.2

| Scenario S4.1.2 | Attempted Gateway creation without proper authentication                           |
| :-------------: | :--------------------------------------------------------------------------------- |
|  Precondition   | The User is not logged or is logged as a Viewer                                    |
| Post condition  | An error message is shown                                                          |
|      Step#      | Description                                                                        |
|        1        | The User requests to register a new Gateway                                        |
|        2        | The System blocks the operation because the User does not have te right privileges |
|        3        | The System shows an error message with an explanation                              |

##### Scenario S4.1.3

| Scenario S4.1.3 | Attempted Gateway creation with MAC address already in use       |
| :-------------: | :--------------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin or an Operator      |
|                 | The MAC address is already in use                                |
| Post condition  | An error message is shown                                        |
|      Step#      | Description                                                      |
|        1        | The User requests to register a new Gateway                      |
|        2        | The System prompts the user for the required information         |
|        3        | The User provides the requested information                      |
|        4        | The System validates the data: the MAC address is already in use |
|        5        | The System shows an error message with an explanation            |

##### Scenario S4.1.4

| Scenario S4.1.4 | Attempted Gateway creation with invalid data                        |
| :-------------: | :------------------------------------------------------------------ |
|  Precondition   | The User is logged in the System as an Admin or an Operator         |
|                 | The input data is invalid or incomplete                             |
| Post condition  | An error message is shown                                           |
|      Step#      | Description                                                         |
|        1        | The User requests to register a new Gateway                         |
|        2        | The System prompts the user for the required information            |
|        3        | The User provides the requested information                         |
|        4        | The System validates the data: at least one invalid parameter found |
|        5        | The System shows an error message with an explanation               |

##### Scenario S4.1.5

| Scenario S4.1.5 | Attempted Gateway creation with invalid Newtork path         |
| :-------------: | :----------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin or an Operator  |
|                 | The Network does not exist in the specified path             |
| Post condition  | An error message is shown                                    |
|      Step#      | Description                                                  |
|        1        | The User requests to register a new Gateway                  |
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

| Scenario 4.2.1 | Gateway removal with cascading deletion of sensors                                                       |
| :------------: | :------------------------------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator                                              |
|                | At least one Gateway must exist with at least one sensor associated                                      |
| Post condition | Gateway removed from the system                                                                          |
|     Step#      | Description                                                                                              |
|       1        | The User selects the network from which to choose the Gateway to remove                                  |
|       2        | The User chooses which Gateway to delete from the selected network                                       |
|       3        | The User requests to delete the selected Gateway, with the option to delete all associated sensors       |
|       4        | The System displays a confirmation prompt containing the list of all sensors associated with the Gateway |
|       5        | The User confirms the operation                                                                          |
|       6        | The System deletes the Gateway and its associated sensors from the system                                |
|       7        | The System notifies the User of the successful deletion                                                  |

##### Scenario 4.2.2

| Scenario 4.2.2 | Gateway removal with sensor reassignment                                                                   |
| :------------: | :--------------------------------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator                                                |
|                | At least one Gateway must exist with at least one sensor associated                                        |
| Post condition | Gateway removed from the system, sensors disassociated from the Gateway                                    |
|     Step#      | Description                                                                                                |
|       1        | The User selects the network from which to choose the Gateway to remove                                    |
|       2        | The User chooses which Gateway to delete from the selected network                                         |
|       3        | The User requests to delete the selected Gateway, with the option to disassociate sensors from the Gateway |
|       4        | The System displays a confirmation prompt containing the list of all sensors associated with the Gateway   |
|       5        | The User confirms the operation                                                                            |
|       6        | The System removes the Gateway from the system and removes the reference from the sensors                  |
|       7        | The System notifies the User of the successful deletion                                                    |

##### Scenario 4.2.3

| Scenario 4.2.3 | Empty Gateway removal                                                   |
| :------------: | :---------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator             |
|                | At least one Gateway must exist with no associated sensors              |
| Post condition | Gateway removed from the system                                         |
|     Step#      | Description                                                             |
|       1        | The User selects the network from which to choose the Gateway to remove |
|       2        | The User chooses which Gateway to delete from the selected network      |
|       3        | The User requests to delete the selected Gateway                        |
|       4        | The System displays a confirmation prompt                               |
|       5        | The User confirms the operation                                         |
|       6        | The System removes the Gateway from the system                          |
|       7        | The System notifies the User of the successful deletion                 |

##### Scenario 4.2.4

| Scenario 4.2.4 | Attempted Gateway removal with non-existent Gateway                     |
| :------------: | :---------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator             |
|                | At least one Gateway must exist with at least one sensor associated     |
| Post condition | Error message displayed                                                 |
|     Step#      | Description                                                             |
|       1        | The User selects the network from which to choose the Gateway to remove |
|       2        | The User enters the MAC address of the Gateway to delete                |
|       3        | The System cannot find the network or the Gateway to delete             |
|       4        | The System displays an error message with the problem description       |

##### Scenario 4.2.5

| Scenario 4.2.5 | Attempted Gateway removal without proper authentication                             |
| :------------: | :---------------------------------------------------------------------------------- |
|  Precondition  | The User is not logged in or is logged as a Viewer                                  |
| Post condition | Error message displayed                                                             |
|     Step#      | Description                                                                         |
|       1        | The User attempts to remove a Gateway                                               |
|       2        | The System blocks the operation because the User does not have the right privileges |
|       3        | The System displays an error message with an explanation                            |

---

#### Use case 4.3, UC4.3

##### FR4.3 Gateway Modification

| Actors Involved  | User                                                           |
| :--------------: | :------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator    |
|                  | At least one Gateway must exist                                |
|  Post condition  | Gateway modified                                               |
| Nominal Scenario | Scenario 4.3.1                                                 |
|     Variants     | NONE                                                           |
|    Exceptions    | Scenario 4.3.2, Scenario 4.3.3, Scenario 4.3.4, Scenario 4.3.5 |

##### Scenario 4.3.1

| Scenario 4.3.1 | Successful Gateway modification                                         |
| :------------: | :---------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator             |
|                | At least one Gateway must exist                                         |
| Post condition | Gateway successfully modified                                           |
|     Step#      | Description                                                             |
|       1        | The User selects the network from which to choose the Gateway to modify |
|       2        | The User chooses which Gateway to modify from the selected network      |
|       3        | The User enters the modified data                                       |
|       4        | The System validates that the entered data is correct                   |
|       5        | The System updates the Gateway                                          |
|       6        | The System notifies the User of the successful Gateway modification     |

##### Scenario 4.3.2

| Scenario 4.3.2 | Attempted Gateway modification without proper authentication                        |
| :------------: | :---------------------------------------------------------------------------------- |
|  Precondition  | The User is not logged in or is logged as a Viewer                                  |
| Post condition | Error message displayed                                                             |
|     Step#      | Description                                                                         |
|       1        | The User attempts to modify a Gateway                                               |
|       2        | The System blocks the operation because the User does not have the right privileges |
|       3        | The System displays an error message with an explanation                            |

##### Scenario 4.3.3

| Scenario 4.3.3 | Attempted Gateway modification with MAC address already in use          |
| :------------: | :---------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator             |
|                | At least one Gateway must exist                                         |
| Post condition | The User cannot modify the Gateway and an error message is displayed    |
|     Step#      | Description                                                             |
|       1        | The User selects the network from which to choose the Gateway to modify |
|       2        | The User chooses which Gateway to modify from the selected network      |
|       3        | The User enters the modified data                                       |
|       4        | The System validates the entered data                                   |
|       5        | The System detects that the MAC address is already in use               |
|       6        | The System displays an error message with the problem description       |

##### Scenario 4.3.4

| Scenario 4.3.4 | Attempted Gateway modification with missing or incomplete input data    |
| :------------: | :---------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator             |
|                | At least one Gateway must exist                                         |
| Post condition | The User cannot modify the Gateway and an error message is displayed    |
|     Step#      | Description                                                             |
|       1        | The User selects the network from which to choose the Gateway to modify |
|       2        | The User chooses which Gateway to modify from the selected network      |
|       3        | The User enters the modified data                                       |
|       4        | The System validates the entered data                                   |
|       5        | The System detects missing or incomplete data                           |
|       6        | The System displays an error message with the problem description       |

##### Scenario 4.3.5

| Scenario 4.3.5 | Attempted Gateway modification with non-existent Gateway                |
| :------------: | :---------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator             |
|                | At least one Gateway must exist                                         |
| Post condition | The User cannot modify the Gateway and an error message is displayed    |
|     Step#      | Description                                                             |
|       1        | The User selects the network from which to choose the Gateway to modify |
|       2        | The User chooses which Gateway to modify from the selected network      |
|       3        | The User enters the modified data                                       |
|       4        | The System validates the entered data                                   |
|       5        | The System detects that the Gateway cannot be found                     |
|       6        | The System displays an error message with the problem description       |

---

#### Use case 4.4, UC4.4

##### FR4.4 Gateway Visualization

| Actors Involved  | User                                                             |
| :--------------: | :--------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator or Viewer |
|  Post condition  | Gateway data visualization                                       |
| Nominal Scenario | Scenario 4.4.1                                                   |
|     Variants     | NONE                                                             |
|    Exceptions    | Scenario 4.4.2, Scenario 4.4.3                                   |

##### Scenario 4.4.1

| Scenario 4.4.1 | Successful Gateway visualization                                                      |
| :------------: | :------------------------------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer                      |
| Post condition | Gateway data visualization                                                            |
|     Step#      | Description                                                                           |
|       1        | The User enters the code of the network to which the Gateway to be visualized belongs |
|       2        | The User enters the MAC address of the Gateway to visualize                           |
|       3        | The System checks the existence of the network and the related Gateway                |
|       4        | The System displays the data of the Gateway with its associated sensors               |

##### Scenario 4.4.2

| Scenario 4.4.2 | Attempted Gateway visualization without proper authentication         |
| :------------: | :-------------------------------------------------------------------- |
|  Precondition  | The User is not logged in                                             |
| Post condition | Error message displayed                                               |
|     Step#      | Description                                                           |
|       1        | The User attempts to visualize a Gateway                              |
|       2        | The System blocks the operation because the User is not authenticated |
|       3        | The System displays an error message with an explanation              |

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

| Actors Involved  | User                                                             |
| :--------------: | :--------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator or Viewer |
|  Post condition  | Visualization of all Gateways in a network                       |
| Nominal Scenario | Scenario 4.5.1                                                   |
|     Variants     | Scenario 4.5.4                                                   |
|    Exceptions    | Scenario 4.5.2, Scenario 4.5.3                                   |

##### Scenario 4.5.1

| Scenario 4.5.1 | Successful visualization of all Gateways in a network                                    |
| :------------: | :--------------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer                         |
| Post condition | Visualization of all Gateways in a network                                               |
|     Step#      | Description                                                                              |
|       1        | The User enters the code of the network for which to display the Gateways                |
|       2        | The System checks that the entered network exists                                        |
|       3        | The System shows the User all the Gateways of that network with their associated sensors |

##### Scenario 4.5.2

| Scenario 4.5.2 | Attempted visualization of all Gateways without proper authentication |
| :------------: | :-------------------------------------------------------------------- |
|  Precondition  | The User is not logged in                                             |
| Post condition | Error message displayed                                               |
|     Step#      | Description                                                           |
|       1        | The User attempts to visualize all Gateways in a network              |
|       2        | The System blocks the operation because the User is not authenticated |
|       3        | The System displays an error message with an explanation              |

##### Scenario 4.5.3

| Scenario 4.5.3 | Visualization of all Gateways with non-existent network                                  |
| :------------: | :--------------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer                         |
| Post condition | Error message displayed                                                                  |
|     Step#      | Description                                                                              |
|       1        | The User enters the code of the network for which to display the Gateways                |
|       2        | The System checks that the entered network exists                                        |
|       3        | The System detects that the network doesn't exist and sends an error message to the User |

##### Scenario 4.5.4

| Scenario 4.5.4 | Visualization of all Gateways in an empty network                                             |
| :------------: | :-------------------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer                              |
|                | The network exists but has no Gateways                                                        |
| Post condition | Special message displayed                                                                     |
|     Step#      | Description                                                                                   |
|       1        | The User enters the code of the network for which to display the Gateways                     |
|       2        | The System checks that the entered network exists                                             |
|       3        | The System detects that the network has no Gateways and shows a different message to the User |

---

#### Use Case 5.1, UC5.1

##### FR5.1 Creation of a Sensor in a specific Gateway

| Actors involved  | User                                                        |
| :--------------: | :---------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator |
|                  | The Gateway exists in the specified path                    |
|  Post condition  | New Sensor created for the specified gateway                |
| Nominal Scenario | S5.1.1                                                      |
|     Variants     | NONE                                                        |
|    Exceptions    | S5.1.2, S5.1.3, S5.1.4, S5.1.5                              |

##### Scenario S5.1.1

| Scenario S5.1.1 | Creation of a new sensor                                    |
| :-------------: | :---------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin or an Operator |
|                 | The Gateway exists in the specified path                    |
| Post condition  | New Sensor created for the specified gateway                |
|                 | A confirmation message is shown                             |
|      Step#      | Description                                                 |
|        1        | The User requests to register a new Sensor                  |
|        2        | The System prompts the user for the required information    |
|        3        | The User provides the requested information                 |
|        4        | The System validates the data: all data is valid            |
|        5        | The System creates the new sensor                           |
|        6        | The System shows a confirmation message                     |

##### Scenario S5.1.2

| Scenario S5.1.2 | Attempted Sensor creation without proper authentication                            |
| :-------------: | :--------------------------------------------------------------------------------- |
|  Precondition   | The User is not logged or is logged as a Viewer                                    |
| Post condition  | An error message is shown                                                          |
|      Step#      | Description                                                                        |
|        1        | The User requests to register a new Sensor                                         |
|        2        | The System blocks the operation because the User does not have te right privileges |
|        3        | The System shows an error message with an explanation                              |

##### Scenario S5.1.3

| Scenario S5.1.3 | Attempted Sensor creation with MAC address already in use        |
| :-------------: | :--------------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin or an Operator      |
|                 | The MAC address is already in use                                |
| Post condition  | An error message is shown                                        |
|      Step#      | Description                                                      |
|        1        | The User requests to register a new Sensor                       |
|        2        | The System prompts the user for the required information         |
|        3        | The User provides the requested information                      |
|        4        | The System validates the data: the MAC address is already in use |
|        5        | The System shows an error message with an explanation            |

##### Scenario S5.1.4

| Scenario S5.1.4 | Attempted Sensor creation with invalid data                         |
| :-------------: | :------------------------------------------------------------------ |
|  Precondition   | The User is logged in the System as an Admin or an Operator         |
|                 | The input data is invalid or incomplete                             |
| Post condition  | An error message is shown                                           |
|      Step#      | Description                                                         |
|        1        | The User requests to register a new Sensor                          |
|        2        | The System prompts the user for the required information            |
|        3        | The User provides the requested information                         |
|        4        | The System validates the data: at least one invalid parameter found |
|        5        | The System shows an error message with an explanation               |

##### Scenario S5.1.5

| Scenario S5.1.5 | Attempted Sensor creation with invalid gateway path          |
| :-------------: | :----------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin or an Operator  |
|                 | The Gateway does not exist in the specified path             |
| Post condition  | An error message is shown                                    |
|      Step#      | Description                                                  |
|        1        | The User requests to register a new Sensor                   |
|        2        | The System prompts the user for the required information     |
|        3        | The User provides the requested information                  |
|        4        | The System validates the data: the Gateway path is incorrect |
|        5        | The System shows an error message with an explanation        |

---

#### Use Case 5.2, UC5.2

##### FR5.2 Deletion of a sensor

| Actors involved  | User                                                                 |
| :--------------: | :------------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator          |
|                  | The Sensor to be deleted exists in the specified gateway and network |
|  Post condition  | The Sensor has been deleted from the system                          |
|                  | A confirmation message is shown                                      |
| Nominal Scenario | S5.2.1                                                               |
|     Variants     | NONE                                                                 |
|    Exceptions    | S5.2.2, S5.2.3                                                       |

##### Scenario S5.2.1

| Scenario S5.2.1 | Deletion of a sensor                                                      |
| :-------------: | :------------------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin or an Operator               |
|                 | The Sensor to be deleted exists in the specified gateway and network      |
| Post condition  | The Sensor has been deleted from the system                               |
|                 | A confirmation message is shown                                           |
|      Step#      | Description                                                               |
|        1        | The User requests to delete a Sensor                                      |
|        2        | The System prompts the user for confirmation                              |
|        3        | The User confirms the deletion                                            |
|        4        | The System validates the data: the Sensor exists in the specified network |
|        5        | The System deletes the Sensor                                             |
|        6        | The System shows a confirmation message                                   |

##### Scenario S5.2.2

| Scenario S5.2.2 | Attempted Sensor deletion without proper authentication                             |
| :-------------: | :---------------------------------------------------------------------------------- |
|  Precondition   | The User is not logged or is logged as a Viewer                                     |
| Post condition  | An error message is shown                                                           |
|      Step#      | Description                                                                         |
|        1        | The User requests to delete a Sensor                                                |
|        2        | The System blocks the operation because the User does not have the right privileges |
|        3        | The System shows an error message with an explanation                               |

##### Scenario S5.2.3

| Scenario S5.2.3 | Attempted Sensor deletion with non-existent sensor                                |
| :-------------: | :-------------------------------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin or an Operator                       |
|                 | The Sensor to be deleted does not exist in the specified gateway or network       |
| Post condition  | An error message is shown                                                         |
|      Step#      | Description                                                                       |
|        1        | The User requests to delete a Sensor                                              |
|        2        | The System prompts the user for confirmation                                      |
|        3        | The User confirms the deletion                                                    |
|        4        | The System validates the data: the Sensor does not exist in the specified network |
|        5        | The System shows an error message with an explanation                             |

---

#### Use case 5.3, UC5.3

##### FR5.3 Modification of a sensor

| Actors involved  | User                                                        |
| :--------------: | :---------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator |
|                  | The Sensor to be modified exists in the specified network   |
|  Post condition  | The Sensor has been updated with the new data               |
|                  | A confirmation message is shown                             |
| Nominal Scenario | S5.3.1                                                      |
|     Variants     | NONE                                                        |
|    Exceptions    | S5.3.2, S5.3.3, S5.3.4, S5.3.5                              |

##### Scenario S5.3.1

| Scenario S5.3.1 | Modification of sensor details                              |
| :-------------: | :---------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin or an Operator |
|                 | The Sensor to be modified exists in the specified network   |
| Post condition  | The Sensor has been updated with the new data               |
|                 | A confirmation message is shown                             |
|      Step#      | Description                                                 |
|        1        | The User requests to modify a Sensor                        |
|        2        | The System prompts the user for the required information    |
|        3        | The User provides the requested information                 |
|        4        | The System validates the data: all data is valid            |
|        5        | The System updates the Sensor                               |
|        6        | The System shows a confirmation message                     |

##### Scenario S5.3.2

| Scenario S5.3.2 | Attempted Sensor modification without proper authentication                         |
| :-------------: | :---------------------------------------------------------------------------------- |
|  Precondition   | The User is not logged or is logged as a Viewer                                     |
| Post condition  | An error message is shown                                                           |
|      Step#      | Description                                                                         |
|        1        | The User requests to modify a Sensor                                                |
|        2        | The System blocks the operation because the User does not have the right privileges |
|        3        | The System shows an error message with an explanation                               |

##### Scenario S5.3.3

| Scenario S5.3.3 | Attempted Sensor modification with MAC address already in use    |
| :-------------: | :--------------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin or an Operator      |
|                 | The new macAddress entered is already in use by another sensor   |
| Post condition  | An error message is shown                                        |
|      Step#      | Description                                                      |
|        1        | The User requests to modify a Sensor                             |
|        2        | The System prompts the user for the required information         |
|        3        | The User provides the requested information                      |
|        4        | The System validates the data: the MAC address is already in use |
|        5        | The System shows an error message with an explanation            |

##### Scenario S5.3.4

| Scenario S5.3.4 | Attempted Sensor modification with invalid data                     |
| :-------------: | :------------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin or an Operator         |
|                 | The input data is invalid or incomplete                             |
| Post condition  | An error message is shown                                           |
|      Step#      | Description                                                         |
|        1        | The User requests to modify a Sensor                                |
|        2        | The System prompts the user for the required information            |
|        3        | The User provides the requested information                         |
|        4        | The System validates the data: at least one invalid parameter found |
|        5        | The System shows an error message with an explanation               |

##### Scenario S5.3.5

| Scenario S5.3.5 | Attempted Sensor modification with invalid gateway path      |
| :-------------: | :----------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin or an Operator  |
|                 | The Gateway does not exist in the specified path             |
| Post condition  | An error message is shown                                    |
|      Step#      | Description                                                  |
|        1        | The User requests to modify a Sensor                         |
|        2        | The System prompts the user for the required information     |
|        3        | The User provides the requested information                  |
|        4        | The System validates the data: the Gateway path is incorrect |
|        5        | The System shows an error message with an explanation        |

---

#### Use case 5.4, UC5.4

##### FR5.4 Viewing sensor details

| Actors involved  | User                                                    |
| :--------------: | :------------------------------------------------------ |
|   Precondition   | The User is logged in the system with any role          |
|                  | The Sensor to be viewed exists in the specified network |
|  Post condition  | The details of the requested Sensor are displayed       |
| Nominal Scenario | S5.4.1                                                  |
|     Variants     | NONE                                                    |
|    Exceptions    | S5.4.2, S5.4.3                                          |

##### Scenario S5.4.1

| Scenario S5.4.1 | Viewing sensor details                                  |
| :-------------: | :------------------------------------------------------ |
|  Precondition   | The User is logged in the system with any role          |
|                 | The Sensor to be viewed exists in the specified network |
| Post condition  | The details of the requested Sensor are displayed       |
|      Step#      | Description                                             |
|        1        | The User requests to view a Sensor's details            |
|        2        | The System validates the request                        |
|        3        | The System displays the Sensor details                  |

##### Scenario S5.4.2

| Scenario S5.4.2 | Attempted Sensor details viewing without authentication               |
| :-------------: | :-------------------------------------------------------------------- |
|  Precondition   | The User is not logged in                                             |
| Post condition  | An error message is shown                                             |
|      Step#      | Description                                                           |
|        1        | The User requests to view a Sensor's details                          |
|        2        | The System blocks the operation because the User is not authenticated |
|        3        | The System shows an error message with an explanation                 |

##### Scenario S5.4.3

| Scenario S5.4.3 | Attempted Sensor details viewing with non-existent sensor       |
| :-------------: | :-------------------------------------------------------------- |
|  Precondition   | The User is logged in the system with any role                  |
|                 | The Sensor to be viewed does not exist in the specified network |
| Post condition  | An error message is shown                                       |
|      Step#      | Description                                                     |
|        1        | The User requests to view a Sensor's details                    |
|        2        | The System validates the request: the Sensor does not exist     |
|        3        | The System shows an error message with an explanation           |

---

#### Use case 5.5, UC5.5

##### FR5.5 Viewing all sensors in a specific gateway

| Actors involved  | User                                                                      |
| :--------------: | :------------------------------------------------------------------------ |
|   Precondition   | The User is logged in the system with any role                            |
|                  | The selected Gateway exists in the specified network                      |
|  Post condition  | The list of all sensors associated with the selected Gateway is displayed |
| Nominal Scenario | S5.5.1                                                                    |
|     Variants     | S5.5.2                                                                    |
|    Exceptions    | S5.5.3, S5.5.4                                                            |

##### Scenario S5.5.1

| Scenario S5.5.1 | Viewing list of sensors in a gateway                                      |
| :-------------: | :------------------------------------------------------------------------ |
|  Precondition   | The User is logged in the system with any role                            |
|                 | The selected Gateway exists in the specified network                      |
| Post condition  | The list of all sensors associated with the selected Gateway is displayed |
|      Step#      | Description                                                               |
|        1        | The User requests to view all sensors in a specific Gateway               |
|        2        | The System validates the request                                          |
|        3        | The System displays the list of sensors with their main information       |

##### Scenario S5.5.2

| Scenario S5.5.2 | Viewing empty sensor list for a gateway                                  |
| :-------------: | :----------------------------------------------------------------------- |
|  Precondition   | The User is logged in the system with any role                           |
|                 | The selected Gateway exists but has no associated sensors                |
| Post condition  | An informational message about the absence of sensors is displayed       |
|      Step#      | Description                                                              |
|        1        | The User requests to view all sensors in a specific Gateway              |
|        2        | The System validates the request                                         |
|        3        | The System detects that there are no sensors associated with the Gateway |
|        4        | The System displays a message indicating no sensors are present          |

##### Scenario S5.5.3

| Scenario S5.5.3 | Attempted Sensor list viewing without authentication                  |
| :-------------: | :-------------------------------------------------------------------- |
|  Precondition   | The User is not logged in                                             |
| Post condition  | An error message is shown                                             |
|      Step#      | Description                                                           |
|        1        | The User requests to view all sensors in a specific Gateway           |
|        2        | The System blocks the operation because the User is not authenticated |
|        3        | The System shows an error message with an explanation                 |

##### Scenario S5.5.4

| Scenario S5.5.4 | Attempted Sensor list viewing with non-existent gateway      |
| :-------------: | :----------------------------------------------------------- |
|  Precondition   | The User is logged in the system with any role               |
|                 | The selected Gateway does not exist in the specified network |
| Post condition  | An error message is shown                                    |
|      Step#      | Description                                                  |
|        1        | The User requests to view all sensors in a specific Gateway  |
|        2        | The System validates the request: the Gateway does not exist |
|        3        | The System shows an error message with an explanation        |

---

#### Use case 6.1, UC6.1

| Actors involved  | Admin, Operator, System                                     |
| :--------------: | :---------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator |
|                  | The specific sensor exists in the system                    |
|  Post condition  | The sensor measurement is saved in the system               |
| Nominal Scenario | S6.1.1                                                      |
|     Variants     | NONE                                                        |
|    Exceptions    | S6.1.2, S6.1.3, S6.1.4                                      |

##### Scenario S6.1.1

| Scenario S6.1.1 | Successful Saving of Sensor Measurement                       |
| :-------------: | :------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin or an Operator   |
|                 | The specific sensor exists in the system                      |
| Post condition  | The sensor measurement is saved in the system                 |
|                 | A confirmation message is shown                               |
|      Step#      | Description                                                   |
|        1        | The User requests to save a measurement for a specific sensor |
|        2        | The System prompts for the measurement data                   |
|        3        | The User provides the measurement data                        |
|        4        | The System validates the data: all data is valid              |
|        5        | The System saves the measurement in the database              |
|        6        | The System shows a confirmation message                       |

##### Scenario S6.1.2

| Scenario S6.1.2 | Invalid or Incomplete Measurement Data                              |
| :-------------: | :------------------------------------------------------------------ |
|  Precondition   | The User is logged in the system as an Admin or an Operator         |
|                 | The specific sensor exists in the system                            |
| Post condition  | An error message is shown                                           |
|      Step#      | Description                                                         |
|        1        | The User requests to save a measurement for a specific sensor       |
|        2        | The System prompts for the measurement data                         |
|        3        | The User provides incomplete or invalid measurement data            |
|        4        | The System validates the data: at least one invalid parameter found |
|        5        | The System shows an error message with an explanation               |

##### Scenario S6.1.3

| Scenario S6.1.3 | Save Measurement Without Proper Authentication                   |
| :-------------: | :--------------------------------------------------------------- |
|  Precondition   | The User is not logged in or does not have Admin/Operator rights |
| Post condition  | An error message is shown                                        |
|      Step#      | Description                                                      |
|        1        | The User attempts to save a measurement for a specific sensor    |
|        2        | The System blocks the operation due to insufficient privileges   |
|        3        | The System shows an error message with an explanation            |

##### Scenario S6.1.4

| Scenario S6.1.4 | Incorrect Sensor Path                                          |
| :-------------: | :------------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin or an Operator    |
|                 | The specified sensor path is incorrect or does not exist       |
| Post condition  | An error message is shown                                      |
|      Step#      | Description                                                    |
|        1        | The User requests to save a measurement for a specific sensor  |
|        2        | The System attempts to locate the sensor at the specified path |
|        3        | The System cannot find the sensor at the specified path        |
|        4        | The System shows an error message with an explanation          |

---

#### Use case 6.2, Visualize sensor measurements (UC6.2)

| Actors involved  | User                                                              |
| :--------------: | :---------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator, or Viewer |
|                  | At least one Network, Gateway, and Sensor exist in the system     |
|  Post condition  | Sensor measurements displayed                                     |
| Nominal Scenario | S6.2.1                                                            |
|     Variants     | NONE                                                              |
|    Exceptions    | S6.2.2, S6.2.3, S6.2.4                                            |

##### Scenario S6.2.1

| Scenario S6.2.1 | Visualize measurements of a Sensor                                                  |
| :-------------: | :---------------------------------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin, Operator, or Viewer                   |
|                 | The Sensor must exist in the system                                                 |
| Post condition  | Sensor measurements displayed                                                       |
|      Step#      | Description                                                                         |
|        1        | The User requests to visualize the measurements of a Sensor                         |
|        2        | The System processes the request: the Network/Gateway/Sensor path is correct        |
|        3        | The System displays the complete list of measurements taken by the specified Sensor |

##### Scenario S6.2.2

| Scenario S6.2.2 | Attempted to visualize Sensor measurements with invalid path                     |
| :-------------: | :------------------------------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin, Operator or Viewer                 |
| Post condition  | An error message is shown                                                        |
|      Step#      | Description                                                                      |
|        1        | The User requests to visualize the measurements of a Sensor                      |
|        2        | The System processes the request: the Network/Gateway/Sensor path is not correct |
|        3        | The System shows an error message with an explanation                            |

##### Scenario S6.2.3

| Scenario S6.2.3 | Attempted to visualize Sensor measurements without authorization                                                                                       |
| :-------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------- |
|  Precondition   | The User is not authenticated                                                                                                                          |
| Post condition  | An error message is shown                                                                                                                              |
|      Step#      | Description                                                                                                                                            |
|        1        | The User requests to visualize the measurements of a Sensor                                                                                            |
|        2        | The System detects that the User is not authenticated in the system, so he doesn't have the necessary authorization to perform the requested operation |
|        3        | The System shows an error message with an explanation                                                                                                  |

##### Scenario S6.2.4

| Scenario S6.2.4 | Attempted to visualize Sensor measurements with invalid data                                                                       |
| :-------------: | :--------------------------------------------------------------------------------------------------------------------------------- |
|  Precondition   | The input data provided (e.g. time interval) is entered in a non-standard or incorrect format, or mandatory parameters are missing |
|                 | The User is logged in the system as an Admin, Operator or Viewer                                                                   |
| Post condition  | An error message is shown                                                                                                          |
|      Step#      | Description                                                                                                                        |
|        1        | The user attempts to generate measurements without having filled in the required parameters or enters them in an incorrect format  |
|        2        | The System displays a message indicating the errors or missing data in the configuration form                                      |

#### Use case 6.3, Visualize statistics of a Sensor (UC6.3)

| Actors involved  | User                                                             |
| :--------------: | :--------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator or Viewer |
|                  | At least one Network, Gateway, and Sensor exist in the system    |
|  Post condition  | Sensor statistics displayed                                      |
| Nominal Scenario | S6.3.1                                                           |
|     Variants     | NONE                                                             |
|    Exceptions    | S6.3.2, S6.3.3, S6.3.4                                           |

##### Scenario S6.3.1

| Scenario S6.3.1 | Visualize statistics of a Sensor                                             |
| :-------------: | :--------------------------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin, Operator, or Viewer            |
|                 | The Sensor must exist in the system                                          |
| Post condition  | Sensor statistics displayed                                                  |
|      Step#      | Description                                                                  |
|        1        | The User requests to visualize the statistics of a Sensor                    |
|        2        | The System processes the request: the Network/Gateway/Sensor path is correct |
|        3        | The System displays the statistics of measurements taken by the Sensor       |

##### Scenario S6.3.2

| Scenario S6.3.2 | Attempted to visualize Sensor statistics with invalid path                       |
| :-------------: | :------------------------------------------------------------------------------- |
|  Precondition   | The User is logged in the system as an Admin, Operator or Viewer                 |
| Post condition  | An error message is shown                                                        |
|      Step#      | Description                                                                      |
|        1        | The User requests to visualize the statistics of a Sensor                        |
|        2        | The System processes the request: the Network/Gateway/Sensor path is not correct |
|        3        | The System shows an error message with an explanation                            |

##### Scenario S6.3.3

| Scenario S6.3.3 | Attempted to visualize Sensor statistics without authorization                                                                                         |
| :-------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------- |
|  Precondition   | The User is not authenticated                                                                                                                          |
| Post condition  | An error message is shown                                                                                                                              |
|      Step#      | Description                                                                                                                                            |
|        1        | The User requests to visualize the statistics of a Sensor                                                                                              |
|        2        | The System detects that the User is not authenticated in the system, so he doesn't have the necessary authorization to perform the requested operation |
|        3        | The System shows an error message with an explanation                                                                                                  |

##### Scenario S6.3.4

| Scenario S6.3.4 | Attempted to visualize Sensor statistics with invalid data                                                                         |
| :-------------: | :--------------------------------------------------------------------------------------------------------------------------------- |
|  Precondition   | The input data provided (e.g. time interval) is entered in a non-standard or incorrect format, or mandatory parameters are missing |
|                 | The User is logged in the system as an Admin, Operator, or Viewer                                                                  |
| Post condition  | An error message is shown                                                                                                          |
|      Step#      | Description                                                                                                                        |
|        1        | The user attempts to generate statistics without having filled in the required parameters or enters them in an incorrect format    |
|        2        | The System displays a message indicating the errors or missing data in the configuration form                                      |

#### Use case 6.4, UC6.4

##### FR6.4 Specific Sensor Outlier Visualization

| Actors Involved  | User                                                             |
| :--------------: | :--------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator or Viewer |
|  Post condition  | Visualization of outliers for a specific sensor                  |
| Nominal Scenario | Scenario 6.4.1                                                   |
|     Variants     | NONE                                                             |
|    Exceptions    | Scenario 6.4.2, Scenario 6.4.3, Scenario 6.4.4                   |

##### Scenario 6.4.1

| Scenario 6.4.1 | Successful visualization of outliers for a specific sensor                     |
| :------------: | :----------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer               |
| Post condition | Visualization of outliers for a specific sensor                                |
|     Step#      | Description                                                                    |
|       1        | The User enters the code of the network to which the sensor's Gateway belongs  |
|       2        | The User enters the MAC address of the Gateway associated with the sensor      |
|       3        | The User enters the MAC address of the sensor for which to view outliers       |
|       4        | The System checks that the entered network, Gateway and sensor exist           |
|       5        | The System displays the outliers from the measurements of that specific sensor |

##### Scenario 6.4.2

| Scenario 6.4.2 | Attempted outlier visualization for non-existent sensor                       |
| :------------: | :---------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer              |
| Post condition | Error message displayed                                                       |
|     Step#      | Description                                                                   |
|       1        | The User enters the code of the network to which the sensor's Gateway belongs |
|       2        | The User enters the MAC address of the Gateway associated with the sensor     |
|       3        | The User enters the MAC address of the sensor for which to view outliers      |
|       4        | The System checks that the entered network, Gateway and sensor exist          |
|       5        | The System detects that the entered network, Gateway or sensor does not exist |
|       6        | The System displays an error message with the problem description             |

##### Scenario 6.4.3

| Scenario 6.4.3 | Attempted outlier visualization without proper authentication         |
| :------------: | :-------------------------------------------------------------------- |
|  Precondition  | The User is not logged in                                             |
| Post condition | Error message displayed                                               |
|     Step#      | Description                                                           |
|       1        | The User attempts to view outliers for a specific sensor              |
|       2        | The System blocks the operation because the User is not authenticated |
|       3        | The System displays an error message with an explanation              |

##### Scenario 6.4.4

| Scenario 6.4.4 | Attempted outlier visualization with invalid or incomplete input data          |
| :------------: | :----------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer               |
| Post condition | Error message displayed                                                        |
|     Step#      | Description                                                                    |
|       1        | The User enters incomplete or invalid data for the network, Gateway, or sensor |
|       2        | The System validates the input data                                            |
|       3        | The System detects that the input data is invalid or incomplete                |
|       4        | The System displays an error message with the problem description              |

---

#### Use case 6.5, UC6.5

##### FR6.5 Visualization of Measurements for a Set of Sensors

| Actors Involved  | User                                                             |
| :--------------: | :--------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator or Viewer |
|  Post condition  | Visualization of measurements for a set of sensors               |
| Nominal Scenario | Scenario 6.5.1                                                   |
|     Variants     | Scenario 6.5.5, Scenario 6.5.6                                   |
|    Exceptions    | Scenario 6.5.2, Scenario 6.5.3, Scenario 6.5.4                   |

##### Scenario 6.5.1

| Scenario 6.5.1 | Successful visualization of measurements for a set of sensors             |
| :------------: | :------------------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer          |
| Post condition | Visualization of measurements for a set of sensors                        |
|     Step#      | Description                                                               |
|       1        | The User enters the code of the network and the set of sensors to view    |
|       2        | The System checks that the network and all sensors in the set exist       |
|       3        | The System displays the measurements for the sensors in the specified set |

##### Scenario 6.5.2

| Scenario 6.5.2 | Attempted measurements visualization without proper authentication    |
| :------------: | :-------------------------------------------------------------------- |
|  Precondition  | The User is not logged in                                             |
| Post condition | Error message displayed                                               |
|     Step#      | Description                                                           |
|       1        | The User attempts to view measurements for a set of sensors           |
|       2        | The System blocks the operation because the User is not authenticated |
|       3        | The System displays an error message with an explanation              |

##### Scenario 6.5.3

| Scenario 6.5.3 | Attempted measurements visualization with non-existent network or sensor  |
| :------------: | :------------------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer          |
| Post condition | Error message displayed                                                   |
|     Step#      | Description                                                               |
|       1        | The User enters the code of the network and the set of sensors to view    |
|       2        | The System checks that the network and all sensors in the set exist       |
|       3        | The System detects that the network or at least one sensor does not exist |
|       4        | The System displays an error message with the problem description         |

##### Scenario 6.5.4

| Scenario 6.5.4 | Attempted measurements visualization with invalid or incomplete input data |
| :------------: | :------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer           |
| Post condition | Error message displayed                                                    |
|     Step#      | Description                                                                |
|       1        | The User enters incomplete or invalid data for the network or sensors      |
|       2        | The System validates the input data                                        |
|       3        | The System detects that the input data is invalid or incomplete            |
|       4        | The System displays an error message with the problem description          |

##### Scenario 6.5.5

| Scenario 6.5.5 | Visualization of all sensors in the network when empty set is provided                            |
| :------------: | :------------------------------------------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer                                  |
|                | The network exists and contains sensors                                                           |
| Post condition | Visualization of measurements for all sensors in the network                                      |
|     Step#      | Description                                                                                       |
|       1        | The User enters the code of the network but provides an empty set of sensors                      |
|       2        | The System checks that the network exists                                                         |
|       3        | The System detects that the set is empty and displays measurements for all sensors in the network |

##### Scenario 6.5.6

| Scenario 6.5.6 | Visualization of network with no sensors                                        |
| :------------: | :------------------------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer                |
|                | The network exists but contains no sensors                                      |
| Post condition | Special message displayed                                                       |
|     Step#      | Description                                                                     |
|       1        | The User enters the code of the network                                         |
|       2        | The System checks that the network exists                                       |
|       3        | The System detects that there are no sensors in the network                     |
|       4        | The System displays a special message informing that the network has no sensors |

---

#### Use Case 6.6, UC6.6

##### FR6.6 Visualization of statistics for a set of sensors in a specific network

| Actors involved  | User                                                                              |
| :--------------: | :-------------------------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator, or Viewer                 |
|                  | The selected network exists in the system                                         |
|  Post condition  | Statistics related to the requested sensors in the selected network are displayed |
| Nominal Scenario | S6.6.1                                                                            |
|     Variants     | S6.6.2, S6.6.6                                                                    |
|    Exceptions    | S6.6.3, S6.6.4, S6.6.5                                                            |

##### Scenario S6.6.1

| Scenario S6.6.1 | Visualization of sensor statistics                                   |
| :-------------: | :------------------------------------------------------------------- |
|  Precondition   | The User is logged in the system                                     |
|                 | The selected network exists in the system                            |
| Post condition  | The statistics are displayed to the User                             |
|      Step#      | Description                                                          |
|        1        | The User requests to view statistics and selects the desired network |
|        2        | The User selects one or more sensors within the network              |
|        3        | The System processes the data and generates statistics               |
|        4        | The System shows the statistics to the User                          |

##### Scenario S6.6.2

| Scenario S6.6.2 | Visualization of statistics for all sensors in a network                                     |
| :-------------: | :------------------------------------------------------------------------------------------- |
|  Precondition   | The User doesn't select any specific sensor                                                  |
| Post condition  | The System shows statistics for all sensors in the selected network                          |
|      Step#      | Description                                                                                  |
|        1        | The User requests to view statistics and selects only the network without specifying sensors |
|        2        | The System automatically selects all sensors associated with the network                     |
|        3        | The System generates and displays statistics for all sensors in the network                  |

##### Scenario S6.6.3

| Scenario S6.6.3 | Attempted statistics visualization without authentication                            |
| :-------------: | :----------------------------------------------------------------------------------- |
|  Precondition   | The User is not logged in                                                            |
| Post condition  | An error message is shown                                                            |
|      Step#      | Description                                                                          |
|        1        | The User attempts to access the "Statistics" section without being logged in         |
|        2        | The System blocks the operation because authentication is required                   |
|        3        | The System redirects to the login screen or shows an authentication required message |

##### Scenario S6.6.4

| Scenario S6.6.4 | Attempted statistics visualization with non-existent network or sensor                  |
| :-------------: | :-------------------------------------------------------------------------------------- |
|  Precondition   | The selected network or at least one sensor in the list doesn't exist in the system     |
| Post condition  | An error message is shown                                                               |
|      Step#      | Description                                                                             |
|        1        | The User selects a non-existent or removed network, or at least one non-existent sensor |
|        2        | The System validates the data: the network or sensor is not found                       |
|        3        | The System shows an error message with an explanation                                   |

##### Scenario S6.6.5

| Scenario S6.6.5 | Attempted statistics visualization with invalid input data                                                                 |
| :-------------: | :------------------------------------------------------------------------------------------------------------------------- |
|  Precondition   | The input data provided (e.g., time interval) is in a non-standard or incorrect format or mandatory parameters are missing |
| Post condition  | An error message is shown                                                                                                  |
|      Step#      | Description                                                                                                                |
|        1        | The User attempts to generate statistics without completing the required parameters or enters them in an incorrect format  |
|        2        | The System validates the data: at least one invalid parameter found                                                        |
|        3        | The System shows an error message that indicates the errors or missing data in the configuration form                      |

##### Scenario S6.6.6

| Scenario S6.6.6 | Attempted statistics visualization for a network with no sensors                           |
| :-------------: | :----------------------------------------------------------------------------------------- |
|  Precondition   | The User doesn't select any specific sensor                                                |
|                 | The selected network has no associated sensors                                             |
| Post condition  | An informational message is shown                                                          |
|      Step#      | Description                                                                                |
|        1        | The User requests to view statistics and selects a network with no sensors                 |
|        2        | The System detects that the network has no sensors                                         |
|        3        | The System shows a message informing that there are no sensors to calculate statistics for |

---

#### Use Case 6.7, UC6.7

##### FR6.7 Visualization of outliers for a set of sensors in a specific network

| Actors involved  | User                                                                              |
| :--------------: | :-------------------------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator, or Viewer                 |
|                  | The selected network exists in the system                                         |
|  Post condition  | Outliers detected for the selected sensors in the specified network are displayed |
| Nominal Scenario | S6.7.1                                                                            |
|     Variants     | S6.7.2, S6.7.6                                                                    |
|    Exceptions    | S6.7.3, S6.7.4, S6.7.5                                                            |

##### Scenario S6.7.1

| Scenario S6.7.1 | Visualization of sensor outliers                                                     |
| :-------------: | :----------------------------------------------------------------------------------- |
|  Precondition   | The User is logged in the system                                                     |
|                 | The selected network exists in the system                                            |
| Post condition  | The outliers are displayed to the User                                               |
|      Step#      | Description                                                                          |
|        1        | The User requests to view measurements and selects the desired network               |
|        2        | The User selects one or more sensors to analyze                                      |
|        3        | The System analyzes the data and identifies any outliers (values outside thresholds) |
|        4        | The System shows the outliers found to the User                                      |

##### Scenario S6.7.2

| Scenario S6.7.2 | Visualization of outliers for all sensors in a network                    |
| :-------------: | :------------------------------------------------------------------------ |
|  Precondition   | The User doesn't select any specific sensor                               |
| Post condition  | The System shows outliers for all sensors in the selected network         |
|      Step#      | Description                                                               |
|        1        | The User selects only the network and leaves the sensor selection empty   |
|        2        | The System automatically includes all sensors associated with the network |
|        3        | The System analyzes and displays outliers for all sensors in the network  |

##### Scenario S6.7.3

| Scenario S6.7.3 | Attempted outlier visualization without authentication                         |
| :-------------: | :----------------------------------------------------------------------------- |
|  Precondition   | The User is not logged in                                                      |
| Post condition  | An error message is shown                                                      |
|      Step#      | Description                                                                    |
|        1        | The User attempts to access the "Measurements" section without being logged in |
|        2        | The System blocks the access and redirects to the login screen                 |
|        3        | The System shows an error message with an explanation                          |

##### Scenario S6.7.4

| Scenario S6.7.4 | Attempted outlier visualization with non-existent network or sensor                                |
| :-------------: | :------------------------------------------------------------------------------------------------- |
|  Precondition   | The selected network or at least one sensor in the list doesn't exist in the system                |
| Post condition  | An error message is shown                                                                          |
|      Step#      | Description                                                                                        |
|        1        | The User selects a non-existent or removed network, or at least one non-existent or removed sensor |
|        2        | The System validates the data: the network or sensor is not found                                  |
|        3        | The System shows an error message with an explanation                                              |

##### Scenario S6.7.5

| Scenario S6.7.5 | Attempted outlier search with invalid or incomplete data                                     |
| :-------------: | :------------------------------------------------------------------------------------------- |
|  Precondition   | The data entered for outlier search is incomplete or invalid                                 |
| Post condition  | An error message is shown                                                                    |
|      Step#      | Description                                                                                  |
|        1        | The User fills out the form with incorrect or missing data                                   |
|        2        | The System validates the data: at least one invalid parameter found                          |
|        3        | The System shows an error message requesting to correct or complete the necessary parameters |

##### Scenario S6.7.6

| Scenario S6.7.6 | Attempted outlier visualization for a network with no sensors                                     |
| :-------------: | :------------------------------------------------------------------------------------------------ |
|  Precondition   | The User doesn't select any specific sensor                                                       |
|                 | The selected network has no associated sensors                                                    |
| Post condition  | An informational message is shown                                                                 |
|      Step#      | Description                                                                                       |
|        1        | The User requests to view measurements and selects a network with no sensors                      |
|        2        | The System detects that the network has no sensors to analyze                                     |
|        3        | The System shows a message informing that it's not possible to calculate outliers without sensors |

---

## Glossary

\<use UML class diagram to define important terms, or concepts in the domain of the application, and their relationships>

\<concepts must be used consistently all over the document, ex in use cases, requirements etc>

**Network**: A logical grouping that allows multiple gateways (and consequently the sensors associated with them) to be grouped together.

**Gateway**: A physical device connected via network to the system through which sensor measurements are received and managed. Each gateway has a set of sensors connected to it.

**Sensor**: A physical device that periodically measures environmental values (e.g., temperature, humidity) and sends them to the system. Each sensor is connected to the system through a gateway.

**Measurement**: The set of data detected by the sensor and processed by the system. The system stores the time when it was acquired, the measured value, and whether this value is an outlier.

**Outlier**: Indicates an anomalous value, specifically when it is above the maximum threshold or below the minimum threshold.

**Statistics**: Consists of the sensor to which it refers, the reference time period, mean, variance, minimum and maximum thresholds.

**User**: A generic user of GeoControl. Users can be divided into three categories; each user can belong to only one category and must authenticate to use the software.

**Admin**: A specific type of user who has all privileges, unlike other categories.

**Operator**: A type of user who can manage measurements, networks, sensors, and gateways, but does not have access to user creation and management.

**Viewer**: A type of user who can only view the data collected by the system and does not have access to other users' data.

## System Design

\<describe here system design>

\<must be consistent with Context diagram>

## Deployment Diagram

\<describe here deployment diagram >
