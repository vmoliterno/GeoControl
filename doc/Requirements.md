# Requirements Document - GeoControl

Date: 18/04/2025

Version: V1 - description of Geocontrol as described in the swagger

| Version number |                                    Change                                    |
| :------------: | :--------------------------------------------------------------------------: |
|       1        |                 Starting point: template from the professors                 |
|      1.1       |                        Fist draft of use cases added                         |
|      1.2       |                            Use case diagram added                            |
|      1.3       |                          Personas and stories added                          |
|      1.4       |      Final version of functional and non functional requirements added       |
|      1.5       |                     Translation of use cases to english                      |
|      1.6       | Added context diagram, system design, deployment diagram and glossary images |
|      1.7       |                              Use cases revised                               |
|      1.8       |                         Added all the missing parts                          |
|      1.9       |                                Final revision                                |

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
    - [Use case 2, UC2](#use-case-2-uc2)
    - [Use case 3, UC3](#use-case-3-uc3)
    - [Use case 4, UC4](#use-case-4-uc4)
    - [Use case 5, UC5](#use-case-5-uc5)
    - [Use case 6, UC6](#use-case-6-uc6)
    - [Use case 7, UC7](#use-case-7-uc7)
    - [Use case 8, UC8](#use-case-8-uc8)
    - [Use case 9, UC9](#use-case-9-uc9)
    - [Use case 10, UC10](#use-case-10-uc10)
    - [Use case 11, UC11](#use-case-11-uc11)
    - [Use case 12, UC12](#use-case-12-uc12)
    - [Use case 13, UC13](#use-case-13-uc13)
    - [Use case 14, UC14](#use-case-14-uc14)
    - [Use case 15, UC15](#use-case-15-uc15)
    - [Use case 16, UC16](#use-case-16-uc16)
    - [Use case 17, UC17](#use-case-17-uc17)
    - [Use case 18, UC18](#use-case-18-uc18)
    - [Use case 19, UC19](#use-case-19-uc19)
  - [System Design](#system-design)
- [Deployment Diagram](#deployment-diagram)

## Informal description

GeoControl is a software system designed for monitoring physical and environmental variables in various contexts: from hydrogeological analyses of mountain areas to the surveillance of historical buildings, and even the control of internal parameters (such as temperature or lighting) in residential or working environments.

## Business Model

The business model is based on a B2B approach, in which software is sold as a customizable technology solution through contracts with public agencies or companies that need continuous environmental monitoring. The main value proposal is the ability to offer a highly reliable system suitable for critical contexts such as natural disaster prevention or cultural heritage preservation.

## Stakeholders

|                   Stakeholder name                   |                                                                                                                           Description                                                                                                                           |
| :--------------------------------------------------: | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
|                        Admin                         |                                                                               User of the application who has full access to all resources, including user and network management                                                                               |
|                       Operator                       |                                                     User of the application who can manage networks, gateways, sensors, and insert measurements, but does not have access to user-related functionalities.                                                      |
|                        Viewer                        |                                       User of the application who can only consult data (read-only operations on networks, gateways, and sensors, as well as measurements), and does not have access to user information                                        |
|                       Gateway                        | A physical device uniquely identified by its MAC address, equipped with a network interface and connected through it to the GeoControl system. Connected to one or more sensors via serial interfaces, through which it receives measured values and timestamps |
| Union of Mountain Communities of the Piedmont region |                                                                                                                       Project commisioner                                                                                                                       |

## Context Diagram and interfaces

### Context Diagram

![Alt Text](images/context_diagram.png)

### Interfaces

\<describe here each interface in the context diagram>

| **Actors** | **Physical Interface** | **Logical Interface** |
|------------|------------------------|------------------------|
| Admin | PC | GUI |
| Operator | PC | GUI |
| Viewer | PC | GUI |
| Gateway | Network interface | Internet |

## Stories and personas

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

![Alt Text](images/use_case_diagram.png)

The use case diagram does not represent the hierarchy of users, but: what the user viewer does can also be done by the user operator and what the user operator does can also be done by the user admin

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

#### Use case 2, UC2

##### FR2.1 User Creation

| Actors involved  | Admin                             |
| :--------------: | :-------------------------------- |
|   Precondition   | The Admin is logged in the system |
|  Post condition  | New User is created in the system |
| Nominal Scenario | S2.1                              |
|     Variants     | NONE                              |
|    Exceptions    | S2.2, S2.3, S2.4                  |

##### Scenario 2.1

| Scenario S2.1  | Successful User Creation                             |
| :------------: | :--------------------------------------------------- |
|  Precondition  | The Admin is logged in the system                    |
| Post condition | New User is created in the system                    |
|                | A confirmation message is shown                      |
|     Step#      | Description                                          |
|       1        | The Admin requests to create a new User              |
|       2        | The System prompts for the required user information |
|       3        | The Admin provides the requested information         |
|       4        | The System validates the data: all data is valid     |
|       5        | The System creates the new User                      |
|       6        | The System shows a confirmation message              |

##### Scenario 2.2

| Scenario S2.2  | Invalid or Incomplete Data                                          |
| :------------: | :------------------------------------------------------------------ |
|  Precondition  | The Admin is logged in the system                                   |
| Post condition | An error message is shown                                           |
|     Step#      | Description                                                         |
|       1        | The Admin requests to create a new User                             |
|       2        | The System prompts for the required user information                |
|       3        | The Admin provides information that is incomplete or invalid        |
|       4        | The System validates the data: at least one invalid parameter found |
|       5        | The System shows an error message with an explanation               |

---

##### Scenario S2.3

| Scenario S2.3  | User Already Exists                                              |
| :------------: | :--------------------------------------------------------------- |
|  Precondition  | The Admin is logged in the system                                |
|                | A User with the same username/email already exists in the system |
| Post condition | An error message is shown                                        |
|     Step#      | Description                                                      |
|       1        | The Admin requests to create a new User                          |
|       2        | The System prompts for the required user information             |
|       3        | The Admin provides the requested information                     |
|       4        | The System validates the data: username/email already in use     |
|       5        | The System shows an error message with an explanation            |

##### Scenario S2.4

| Scenario S2.4  | User Creation Without Proper Authentication                    |
| :------------: | :------------------------------------------------------------- |
|  Precondition  | The User is not logged in or does not have Admin rights        |
| Post condition | An error message is shown                                      |
|     Step#      | Description                                                    |
|       1        | The User attempts to create a new User                         |
|       2        | The System blocks the operation due to insufficient privileges |
|       3        | The System shows an error message with an explanation          |

---

#### Use case 3, UC3

##### FR2.2 User List

| Actors involved  | Admin, Operator                            |
| :--------------: | :----------------------------------------- |
|   Precondition   | The Admin/Operator is logged in the system |
|  Post condition  | The list of all users is displayed         |
| Nominal Scenario | S3.1                                       |
|     Variants     | NONE                                       |
|    Exceptions    | S3.2                                       |

##### Scenario S3.1

| Scenario S3.1  | Successful Viewing of All Users                       |
| :------------: | :---------------------------------------------------- |
|  Precondition  | The Admin/Operator is logged in the system            |
| Post condition | The list of all users is displayed                    |
|     Step#      | Description                                           |
|       1        | The Admin/Operator requests to view all users         |
|       2        | The System retrieves the users data from the database |
|       3        | The System displays the list of all users             |

##### Scenario S3.2

| Scenario S3.2  | View All Users Without Proper Authentication                     |
| :------------: | :--------------------------------------------------------------- |
|  Precondition  | The User is not logged in or does not have Admin/Operator rights |
| Post condition | An error message is shown                                        |
|     Step#      | Description                                                      |
|       1        | The User attempts to view all users                              |
|       2        | The System blocks the operation due to insufficient privileges   |
|       3        | The System shows an error message with an explanation            |

---

#### Use case 4, UC4

##### FR2.3 User Details

| Actors involved  | Admin                                    |
| :--------------: | :--------------------------------------- |
|   Precondition   | The Admin is logged in the system        |
|  Post condition  | The requested user details are displayed |
| Nominal Scenario | S4.1                                     |
|     Variants     | NONE                                     |
|    Exceptions    | S4.2, S4.3                               |

##### Scenario S4.1

| Scenario S4.1  | Successful Viewing of a Single User                   |
| :------------: | :---------------------------------------------------- |
|  Precondition  | The Admin is logged in the system                     |
|                | The requested user exists in the system               |
| Post condition | The user details are displayed                        |
|     Step#      | Description                                           |
|       1        | The Admin requests to view a specific user            |
|       2        | The System retrieves the user data from the database  |
|       3        | The System displays the details of the requested user |

##### Scenario S4.2

| Scenario S4.2  | Non-existent User                                     |
| :------------: | :---------------------------------------------------- |
|  Precondition  | The Admin is logged in the system                     |
|                | The requested user does not exist in the system       |
| Post condition | An error message is shown                             |
|     Step#      | Description                                           |
|       1        | The Admin requests to view a specific user            |
|       2        | The System attempts to retrieve the user data         |
|       3        | The System cannot find the requested user             |
|       4        | The System shows an error message with an explanation |

##### Scenario S4.3

| Scenario S4.3  | View User Without Proper Authentication                        |
| :------------: | :------------------------------------------------------------- |
|  Precondition  | The User is not logged in or does not have Admin rights        |
| Post condition | An error message is shown                                      |
|     Step#      | Description                                                    |
|       1        | The User attempts to view a specific user                      |
|       2        | The System blocks the operation due to insufficient privileges |
|       3        | The System shows an error message with an explanation          |

---

#### Use case 5, UC5

##### FR2.4 Delete User

| Actors involved  | Admin                                         |
| :--------------: | :-------------------------------------------- |
|   Precondition   | The Admin is logged in the system             |
|  Post condition  | The specified user is deleted from the system |
| Nominal Scenario | S5.1                                          |
|     Variants     | NONE                                          |
|    Exceptions    | S5.2, S5.3                                    |

##### Scenario S5.1

| Scenario S5.1  | Successful User Deletion                      |
| :------------: | :-------------------------------------------- |
|  Precondition  | The Admin is logged in the system             |
|                | The specified user exists in the system       |
| Post condition | The user is deleted from the system           |
|                | A confirmation message is shown               |
|     Step#      | Description                                   |
|       1        | The Admin requests to delete a specific user  |
|       2        | The System asks for confirmation              |
|       3        | The Admin confirms the deletion               |
|       4        | The System deletes the user from the database |
|       5        | The System shows a confirmation message       |

##### Scenario S5.2

| Scenario S5.2  | Non-existent User                                     |
| :------------: | :---------------------------------------------------- |
|  Precondition  | The Admin is logged in the system                     |
|                | The specified user does not exist in the system       |
| Post condition | An error message is shown                             |
|     Step#      | Description                                           |
|       1        | The Admin requests to delete a specific user          |
|       2        | The System attempts to locate the user                |
|       3        | The System cannot find the requested user             |
|       4        | The System shows an error message with an explanation |

##### Scenario S5.3

| Scenario S5.3  | Delete User Without Proper Authentication                      |
| :------------: | :------------------------------------------------------------- |
|  Precondition  | The User is not logged in or does not have Admin rights        |
| Post condition | An error message is shown                                      |
|     Step#      | Description                                                    |
|       1        | The User attempts to delete a specific user                    |
|       2        | The System blocks the operation due to insufficient privileges |
|       3        | The System shows an error message with an explanation          |

---

#### Use case 6, UC6

##### FR3.1 Network creation

| Actors involved  | User                                                        |
| :--------------: | :---------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator |
|  Post condition  | New Network created in the system                           |
| Nominal Scenario | S6.1                                                        |
|     Variants     | NONE                                                        |
|    Exceptions    | S6.2, S6.3, S6.4                                            |

##### Scenario S6.1

| Scenario S6.1  | Creation of a new network                                                   |
| :------------: | :-------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator                 |
| Post condition | New Network registered in the system                                        |
|                | A confirmation message is shown                                             |
|     Step#      | Description                                                                 |
|       1        | The User requests to register a new Network                                 |
|       2        | The System prompts the user for: code, name, and description of the Network |
|       3        | The User provides the requested information                                 |
|       4        | The System validates the data: all data is valid                            |
|       5        | The System creates the new Network                                          |
|       6        | The System shows a confirmation message                                     |

##### Scenario S6.2

| Scenario S6.2  | Attempted Network creation with invalid data                                |
| :------------: | :-------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the System as an Admin or an Operator                 |
|                | The input data is invalid or incomplete                                     |
| Post condition | An error message is shown                                                   |
|     Step#      | Description                                                                 |
|       1        | The User requests to register a new Network                                 |
|       2        | The System prompts the user for: code, name, and description of the Network |
|       3        | The User provides the requested information                                 |
|       4        | The System validates the data: at least one invalid parameter found         |
|       5        | The System shows an error message with an explanation                       |

##### Scenario S6.3

| Scenario S6.3  | Attempted Network creation with a code already in use                                        |
| :------------: | :------------------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator                                  |
|                | At least one Network exists in the system                                                    |
| Post condition | An error message is shown                                                                    |
|     Step#      | Description                                                                                  |
|       1        | The User requests to register a new Network                                                  |
|       2        | The System prompts the user for: code, name, and description of the Network                  |
|       3        | The User provides the requested information                                                  |
|       4        | The System validates the data: a Network with the provided code already exists in the system |
|       5        | The System shows an error message with an explanation                                        |

##### Scenario S6.4

| Scenario S6.4  | Attempted Network creation without proper authentication                                                      |
| :------------: | :------------------------------------------------------------------------------------------------------------ |
|  Precondition  | The User is not logged in or is logged as a Viewer                                                            |
| Post condition | An error message is shown                                                                                     |
|     Step#      | Description                                                                                                   |
|       1        | The User requests to register a new Network                                                                   |
|       2        | The System detects that the User does not have the necessary authorization to perform the requested operation |
|       3        | The System shows an error message with an explanation                                                         |

#### Use case 7, UC7

##### FR3.2 Network elimination

| Actors involved  | User                                                        |
| :--------------: | :---------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator |
|                  | At least one Network exists in the system                   |
|  Post condition  | Network removed from the system                             |
| Nominal Scenario | S7.1                                                        |
|     Variants     | S7.2                                                        |
|    Exceptions    | S7.3, S7.4                                                  |

##### Scenario S7.1

| Scenario S7.1  | Network deletion with cascade deletion of gateways                                                                                            |
| :------------: | :-------------------------------------------------------------------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator                                                                                   |
|                | The Network to be deleted exists in the system                                                                                                |
|                | The Network has at least one Gateway associated with it                                                                                       |
| Post condition | Network and its associated Gateways successfully deleted                                                                                      |
|     Step#      | Description                                                                                                                                   |
|       1        | The User requests to delete a Network, with cascade deletion option                                                                           |
|       2        | The System checks the existence of the Network through its unique code. The requested Network exists in the system.                           |
|       3        | The System displays a confirmation warning containing the list of all Gateways associated with the Network that will be deleted along with it |
|       4        | The User confirms the operation                                                                                                               |
|       5        | The System deletes the Network and the corresponding Gateways from the system                                                                 |
|       6        | The System notifies the User of the successful deletion                                                                                       |

##### Scenario S7.2

| Scenario S7.2  | Empty Network deletion                                                                                              |
| :------------: | :------------------------------------------------------------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin or an Operator                                                         |
|                | The Network to be deleted exists in the system                                                                      |
|                | The Network has no associated Gateways                                                                              |
| Post condition | Network successfully deleted                                                                                        |
|     Step#      | Description                                                                                                         |
|       1        | The User requests to delete a Network                                                                               |
|       2        | The System checks the existence of the Network through its unique code. The requested Network exists in the system. |
|       3        | The System displays a confirmation warning                                                                          |
|       4        | The User confirms the operation                                                                                     |
|       5        | The System deletes the Network from the system                                                                      |
|       6        | The System notifies the User of the successful deletion                                                             |

##### Scenario S7.3

| Scenario S7.3  | Attempted Network deletion with incorrect code                                                                                 |
| :------------: | :----------------------------------------------------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator                                                                    |
| Post condition | An error message is shown                                                                                                      |
|     Step#      | Description                                                                                                                    |
|       1        | The User requests to delete a Network                                                                                          |
|       2        | The System checks the existence of the Network through its unique code. No Network in the system is associated with that code. |
|       3        | The System shows an error message with an explanation                                                                          |

##### Scenario S7.4

| Scenario S7.4  | Attempted Network deletion without authorization                                                              |
| :------------: | :------------------------------------------------------------------------------------------------------------ |
|  Precondition  | The User is not logged in or is logged as a Viewer                                                            |
| Post condition | An error message is shown                                                                                     |
|     Step#      | Description                                                                                                   |
|       1        | The User requests to delete a Network                                                                         |
|       2        | The System detects that the User does not have the necessary authorization to perform the requested operation |
|       3        | The System shows an error message with an explanation                                                         |

#### Use case 8, UC8

##### FR3.3 Modify network

| Actors involved  | User                                                        |
| :--------------: | :---------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator |
|                  | At least one Network exists in the system                   |
|  Post condition  | Network modified                                            |
| Nominal Scenario | S8.1                                                        |
|     Variants     | NONE                                                        |
|    Exceptions    | S8.2, S8.3, S8.4, S8.5                                      |

##### Scenario S8.1

| Scenario S8.1  | Modification of a Network                                                                                           |
| :------------: | :------------------------------------------------------------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin or an Operator                                                         |
|                | The Network to be modified exists in the system                                                                     |
| Post condition | Network correctly modified                                                                                          |
|     Step#      | Description                                                                                                         |
|       1        | The User requests to modify a Network                                                                               |
|       2        | The System checks the existence of the Network through its unique code. The requested Network exists in the system. |
|       3        | The System prompts the User for the data to be modified, pre-loading the existing data.                             |
|       4        | The User confirms the operation                                                                                     |
|       5        | The System validates the data: all data is valid                                                                    |
|       6        | The System modifies the corresponding Network                                                                       |
|       7        | The System notifies the User of the successful modification                                                         |

##### Scenario S8.2

| Scenario S8.2  | Attempted Network modification with invalid data                                                                    |
| :------------: | :------------------------------------------------------------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin or an Operator                                                         |
|                | The Network to be modified exists in the system                                                                     |
| Post condition | An error message is shown                                                                                           |
|     Step#      | Description                                                                                                         |
|       1        | The User requests to modify a Network                                                                               |
|       2        | The System checks the existence of the Network through its unique code. The requested Network exists in the system. |
|       3        | The System prompts the User for the data to be modified, pre-loading the existing data.                             |
|       4        | The User confirms the operation                                                                                     |
|       5        | The System validates the data: at least one invalid parameter found                                                 |
|       6        | The System shows an error message with an explanation                                                               |

##### Scenario S8.3

| Scenario S8.3  | Attempted Network modification with a code already in use                                                           |
| :------------: | :------------------------------------------------------------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin or an Operator                                                         |
|                | The Network to be modified exists in the system                                                                     |
| Post condition | An error message is shown                                                                                           |
|     Step#      | Description                                                                                                         |
|       1        | The User requests to modify a Network                                                                               |
|       2        | The System checks the existence of the Network through its unique code. The requested Network exists in the system. |
|       3        | The System prompts the User for the data to be modified, pre-loading the existing data.                             |
|       4        | The User confirms the operation                                                                                     |
|       5        | The System validates the data: a Network with the provided code already exists in the system.                       |
|       6        | The System shows an error message with an explanation                                                               |

##### Scenario S8.4

| Scenario S8.4  | Attempted Network modification with incorrect code                                                                             |
| :------------: | :----------------------------------------------------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator                                                                    |
| Post condition | An error message is shown                                                                                                      |
|     Step#      | Description                                                                                                                    |
|       1        | The User requests to modify a Network                                                                                          |
|       2        | The System checks the existence of the Network through its unique code. No Network in the system is associated with that code. |
|       3        | The System shows an error message with an explanation                                                                          |

##### Scenario S8.5

| Scenario S8.5  | Attempted Network modification without authorization                                                          |
| :------------: | :------------------------------------------------------------------------------------------------------------ |
|  Precondition  | The User is not logged in or is logged as a Viewer                                                            |
| Post condition | An error message is shown                                                                                     |
|     Step#      | Description                                                                                                   |
|       1        | The User requests to modify a Network                                                                         |
|       2        | The System detects that the User does not have the necessary authorization to perform the requested operation |
|       3        | The System shows an error message with an explanation                                                         |

#### Use case 9, UC9

##### FR3.4 View network details

| Actors involved  | User                                                              |
| :--------------: | :---------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator, or Viewer |
|                  | At least one Network exists in the system                         |
|  Post condition  | Network details displayed                                         |
| Nominal Scenario | S9.1                                                              |
|     Variants     | NONE                                                              |
|    Exceptions    | S9.2, S9.3                                                        |

##### Scenario S9.1

| Scenario S9.1  | Visualize a single Network                                                                                                                              |
| :------------: | :------------------------------------------------------------------------------------------------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer                                                                                        |
|                | The Network to be visualized exists in the system                                                                                                       |
| Post condition | Network details displayed                                                                                                                               |
|     Step#      | Description                                                                                                                                             |
|       1        | The User requests to visualize a Network                                                                                                                |
|       2        | The System checks the existence of the Network through its unique code. The requested Network exists in the system.                                     |
|       3        | The System displays the Network data, also showing details related to the Gateways associated with it and the Sensors connected to each Gateway present |

##### Scenario S9.2

| Scenario S9.2  | Attempt to visualize Network with wrong code                                                                                   |
| :------------: | :----------------------------------------------------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer                                                               |
| Post condition | An error message is shown                                                                                                      |
|     Step#      | Description                                                                                                                    |
|       1        | The User requests to visualize a Network                                                                                       |
|       2        | The System checks the existence of the Network through its unique code. No Network in the system is associated with that code. |
|       3        | The System shows an error message with an explanation                                                                          |

##### Scenario S9.3

| Scenario S9.3  | Attempted to visualize Network without authentication                                                                                                  |
| :------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------- |
|  Precondition  | The User is not authenticated                                                                                                                          |
| Post condition | An error message is shown                                                                                                                              |
|     Step#      | Description                                                                                                                                            |
|       1        | The User requests to view a Network                                                                                                                    |
|       2        | The System detects that the User is not authenticated in the system, so he doesn't have the necessary authorization to perform the requested operation |
|       3        | The System shows an error message with an explanation                                                                                                  |

#### Use case 10, UC10

##### FR3.5 Visualize all the Networks

| Actors involved  | User                                                              |
| :--------------: | :---------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator, or Viewer |
|                  | At least one Network exists in the system                         |
|  Post condition  | All Networks displayed                                            |
| Nominal Scenario | S10.1                                                             |
|     Variants     | S10.2                                                             |
|    Exceptions    | S10.3                                                             |

##### Scenario S10.1

| Scenario S10.1 | Visualize all Networks                                                                                          |
| :------------: | :-------------------------------------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator, or Viewer                                               |
|                | At least one Network exists in the system                                                                       |
| Post condition | List of all existing Networks displayed                                                                         |
|     Step#      | Description                                                                                                     |
|       1        | The User requests to visualize all Networks                                                                     |
|       2        | The System retrieves the complete list of Networks present in the system                                        |
|       3        | The System displays the complete list of Networks, with potential details about associated Gateways and Sensors |

##### Scenario S10.2

| Scenario S10.2 | Attempted to visualize all Networks with no Networks registered in the system |
| :------------: | :---------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system with any role                                |
|                | The system has no registered Networks                                         |
| Post condition | A notification is displayed                                                   |
|     Step#      | Description                                                                   |
|       1        | The User requests to visualize all Networks                                   |
|       2        | The System finds no Networks in the system                                    |
|       3        | The System displays a message informing about the absence of Networks         |

##### Scenario S10.3

| Scenario S10.3 | Attempted viewing of all Networks without authorization                                                                                                |
| :------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------- |
|  Precondition  | The User is not authenticated                                                                                                                          |
| Post condition | An error message is shown                                                                                                                              |
|     Step#      | Description                                                                                                                                            |
|       1        | The User requests to view all Networks                                                                                                                 |
|       2        | The System detects that the User is not authenticated in the system, so he doesn't have the necessary authorization to perform the requested operation |
|       3        | The System shows an error message with an explanation                                                                                                  |

#### Use case 11, UC11

##### FR4.1 Creation of gateway given a network

| Actors involved  | User                                                        |
| :--------------: | :---------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator |
|                  | The Network exists in the specified path                    |
|  Post condition  | New Gateway created for the specified network               |
| Nominal Scenario | S11.1                                                       |
|     Variants     | NONE                                                        |
|    Exceptions    | S11.2, S11.3, S11.4, S11.5                                  |

##### Scenario 11.1

| Scenario S11.1 | Creation of a new gateway                                   |
| :------------: | :---------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator |
|                | The Network exists in the specified path                    |
| Post condition | New Gateway created for the specified network               |
|                | A confirmation message is shown                             |
|     Step#      | Description                                                 |
|       1        | The User requests to register a new Gateway                 |
|       2        | The System prompts the user for the required information    |
|       3        | The User provides the requested information                 |
|       4        | The System validates the data: all data is valid            |
|       5        | The System creates the new gateway                          |
|       6        | The System shows a confirmation message                     |

##### Scenario 11.2

| Scenario S11.2 | Attempted Gateway creation without proper authentication                           |
| :------------: | :--------------------------------------------------------------------------------- |
|  Precondition  | The User is not logged or is logged as a Viewer                                    |
| Post condition | An error message is shown                                                          |
|     Step#      | Description                                                                        |
|       1        | The User requests to register a new Gateway                                        |
|       2        | The System blocks the operation because the User does not have te right privileges |
|       3        | The System shows an error message with an explanation                              |

##### Scenario S11.3

| Scenario S11.3 | Attempted Gateway creation with MAC address already in use       |
| :------------: | :--------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator      |
|                | The MAC address is already in use                                |
| Post condition | An error message is shown                                        |
|     Step#      | Description                                                      |
|       1        | The User requests to register a new Gateway                      |
|       2        | The System prompts the user for the required information         |
|       3        | The User provides the requested information                      |
|       4        | The System validates the data: the MAC address is already in use |
|       5        | The System shows an error message with an explanation            |

##### Scenario S11.4

| Scenario S11.4 | Attempted Gateway creation with invalid data                        |
| :------------: | :------------------------------------------------------------------ |
|  Precondition  | The User is logged in the System as an Admin or an Operator         |
|                | The input data is invalid or incomplete                             |
| Post condition | An error message is shown                                           |
|     Step#      | Description                                                         |
|       1        | The User requests to register a new Gateway                         |
|       2        | The System prompts the user for the required information            |
|       3        | The User provides the requested information                         |
|       4        | The System validates the data: at least one invalid parameter found |
|       5        | The System shows an error message with an explanation               |

##### Scenario S11.5

| Scenario S11.5 | Attempted Gateway creation with invalid Newtork path         |
| :------------: | :----------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator  |
|                | The Network does not exist in the specified path             |
| Post condition | An error message is shown                                    |
|     Step#      | Description                                                  |
|       1        | The User requests to register a new Gateway                  |
|       2        | The System prompts the user for the required information     |
|       3        | The User provides the requested information                  |
|       4        | The System validates the data: the Network path is incorrect |
|       5        | The System shows an error message with an explanation        |

---

#### Use case 12, UC12

##### FR4.2 Gateway Removal

| Actors Involved  | User                                                        |
| :--------------: | :---------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator |
|                  | At least one Gateway must exist                             |
|  Post condition  | Gateway removed from the system                             |
| Nominal Scenario | Scenario 12.1                                               |
|     Variants     | Scenario 12.2, Scenario 12.3                                |
|    Exceptions    | Scenario 12.4, Scenario 12.5                                |

##### Scenario 12.1

| Scenario 12.1  | Gateway removal with cascading deletion of sensors                                                       |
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

##### Scenario 12.2

| Scenario 12.2  | Gateway removal with sensor reassignment                                                                   |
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

##### Scenario 12.3

| Scenario 12.3  | Empty Gateway removal                                                   |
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

##### Scenario 12.4

| Scenario 12.4  | Attempted Gateway removal with non-existent Gateway                     |
| :------------: | :---------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator             |
|                | At least one Gateway must exist with at least one sensor associated     |
| Post condition | Error message displayed                                                 |
|     Step#      | Description                                                             |
|       1        | The User selects the network from which to choose the Gateway to remove |
|       2        | The User enters the MAC address of the Gateway to delete                |
|       3        | The System cannot find the network or the Gateway to delete             |
|       4        | The System displays an error message with the problem description       |

##### Scenario 12.5

| Scenario 12.5  | Attempted Gateway removal without proper authentication                             |
| :------------: | :---------------------------------------------------------------------------------- |
|  Precondition  | The User is not logged in or is logged as a Viewer                                  |
| Post condition | Error message displayed                                                             |
|     Step#      | Description                                                                         |
|       1        | The User attempts to remove a Gateway                                               |
|       2        | The System blocks the operation because the User does not have the right privileges |
|       3        | The System displays an error message with an explanation                            |

---

#### Use case 13, UC13

##### FR4.3 Gateway Modification

| Actors Involved  | User                                                        |
| :--------------: | :---------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator |
|                  | At least one Gateway must exist                             |
|  Post condition  | Gateway modified                                            |
| Nominal Scenario | Scenario 13.1                                               |
|     Variants     | NONE                                                        |
|    Exceptions    | Scenario 13.2, Scenario 13.3, Scenario 13.4, Scenario 13.5  |

##### Scenario 13.1

| Scenario 13.1  | Successful Gateway modification                                         |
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

##### Scenario 13.2

| Scenario 13.2  | Attempted Gateway modification without proper authentication                        |
| :------------: | :---------------------------------------------------------------------------------- |
|  Precondition  | The User is not logged in or is logged as a Viewer                                  |
| Post condition | Error message displayed                                                             |
|     Step#      | Description                                                                         |
|       1        | The User attempts to modify a Gateway                                               |
|       2        | The System blocks the operation because the User does not have the right privileges |
|       3        | The System displays an error message with an explanation                            |

##### Scenario 13.3

| Scenario 13.3  | Attempted Gateway modification with MAC address already in use          |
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

##### Scenario 13.4

| Scenario 13.4  | Attempted Gateway modification with missing or incomplete input data    |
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

##### Scenario 13.5

| Scenario 13.5  | Attempted Gateway modification with non-existent Gateway                |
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

#### Use case 14, UC14

##### FR4.4 Gateway Visualization

| Actors Involved  | User                                                             |
| :--------------: | :--------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator or Viewer |
|  Post condition  | Gateway data visualization                                       |
| Nominal Scenario | Scenario 14.1                                                    |
|     Variants     | NONE                                                             |
|    Exceptions    | Scenario 14.2, Scenario 14.3                                     |

##### Scenario 14.1

| Scenario 14.1  | Successful Gateway visualization                                                      |
| :------------: | :------------------------------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer                      |
| Post condition | Gateway data visualization                                                            |
|     Step#      | Description                                                                           |
|       1        | The User enters the code of the network to which the Gateway to be visualized belongs |
|       2        | The User enters the MAC address of the Gateway to visualize                           |
|       3        | The System checks the existence of the network and the related Gateway                |
|       4        | The System displays the data of the Gateway with its associated sensors               |

##### Scenario 14.2

| Scenario 14.2  | Attempted Gateway visualization without proper authentication         |
| :------------: | :-------------------------------------------------------------------- |
|  Precondition  | The User is not logged in                                             |
| Post condition | Error message displayed                                               |
|     Step#      | Description                                                           |
|       1        | The User attempts to visualize a Gateway                              |
|       2        | The System blocks the operation because the User is not authenticated |
|       3        | The System displays an error message with an explanation              |

##### Scenario 14.3

| Scenario 14.3  | Gateway visualization with non-existent Gateway                                       |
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

#### Use case 15, UC15

##### FR4.5 Visualization of all Gateways in a network

| Actors Involved  | User                                                             |
| :--------------: | :--------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator or Viewer |
|  Post condition  | Visualization of all Gateways in a network                       |
| Nominal Scenario | Scenario 15.1                                                    |
|     Variants     | Scenario 15.4                                                    |
|    Exceptions    | Scenario 15.2, Scenario 15.3                                     |

##### Scenario 15.1

| Scenario 15.1  | Successful visualization of all Gateways in a network                                    |
| :------------: | :--------------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer                         |
| Post condition | Visualization of all Gateways in a network                                               |
|     Step#      | Description                                                                              |
|       1        | The User enters the code of the network for which to display the Gateways                |
|       2        | The System checks that the entered network exists                                        |
|       3        | The System shows the User all the Gateways of that network with their associated sensors |

##### Scenario 15.2

| Scenario 15.2  | Attempted visualization of all Gateways without proper authentication |
| :------------: | :-------------------------------------------------------------------- |
|  Precondition  | The User is not logged in                                             |
| Post condition | Error message displayed                                               |
|     Step#      | Description                                                           |
|       1        | The User attempts to visualize all Gateways in a network              |
|       2        | The System blocks the operation because the User is not authenticated |
|       3        | The System displays an error message with an explanation              |

##### Scenario 15.3

| Scenario 15.3  | Visualization of all Gateways with non-existent network                                  |
| :------------: | :--------------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer                         |
| Post condition | Error message displayed                                                                  |
|     Step#      | Description                                                                              |
|       1        | The User enters the code of the network for which to display the Gateways                |
|       2        | The System checks that the entered network exists                                        |
|       3        | The System detects that the network doesn't exist and sends an error message to the User |

##### Scenario 15.4

| Scenario 15.4  | Visualization of all Gateways in an empty network                                             |
| :------------: | :-------------------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer                              |
|                | The network exists but has no Gateways                                                        |
| Post condition | Special message displayed                                                                     |
|     Step#      | Description                                                                                   |
|       1        | The User enters the code of the network for which to display the Gateways                     |
|       2        | The System checks that the entered network exists                                             |
|       3        | The System detects that the network has no Gateways and shows a different message to the User |

---

#### Use Case 16, UC16

##### FR5.1 Creation of a Sensor in a specific Gateway

| Actors involved  | User                                                        |
| :--------------: | :---------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator |
|                  | The Gateway exists in the specified path                    |
|  Post condition  | New Sensor created for the specified gateway                |
| Nominal Scenario | S16.1                                                       |
|     Variants     | NONE                                                        |
|    Exceptions    | S16.2, S16.3, S16.4, S16.5                                  |

##### Scenario S16.1

| Scenario S16.1 | Creation of a new sensor                                    |
| :------------: | :---------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator |
|                | The Gateway exists in the specified path                    |
| Post condition | New Sensor created for the specified gateway                |
|                | A confirmation message is shown                             |
|     Step#      | Description                                                 |
|       1        | The User requests to register a new Sensor                  |
|       2        | The System prompts the user for the required information    |
|       3        | The User provides the requested information                 |
|       4        | The System validates the data: all data is valid            |
|       5        | The System creates the new sensor                           |
|       6        | The System shows a confirmation message                     |

##### Scenario S16.2

| Scenario S16.2 | Attempted Sensor creation without proper authentication                            |
| :------------: | :--------------------------------------------------------------------------------- |
|  Precondition  | The User is not logged or is logged as a Viewer                                    |
| Post condition | An error message is shown                                                          |
|     Step#      | Description                                                                        |
|       1        | The User requests to register a new Sensor                                         |
|       2        | The System blocks the operation because the User does not have te right privileges |
|       3        | The System shows an error message with an explanation                              |

##### Scenario S16.3

| Scenario S16.3 | Attempted Sensor creation with MAC address already in use        |
| :------------: | :--------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator      |
|                | The MAC address is already in use                                |
| Post condition | An error message is shown                                        |
|     Step#      | Description                                                      |
|       1        | The User requests to register a new Sensor                       |
|       2        | The System prompts the user for the required information         |
|       3        | The User provides the requested information                      |
|       4        | The System validates the data: the MAC address is already in use |
|       5        | The System shows an error message with an explanation            |

##### Scenario S16.4

| Scenario S16.4 | Attempted Sensor creation with invalid data                         |
| :------------: | :------------------------------------------------------------------ |
|  Precondition  | The User is logged in the System as an Admin or an Operator         |
|                | The input data is invalid or incomplete                             |
| Post condition | An error message is shown                                           |
|     Step#      | Description                                                         |
|       1        | The User requests to register a new Sensor                          |
|       2        | The System prompts the user for the required information            |
|       3        | The User provides the requested information                         |
|       4        | The System validates the data: at least one invalid parameter found |
|       5        | The System shows an error message with an explanation               |

##### Scenario S16.5

| Scenario S16.5 | Attempted Sensor creation with invalid gateway path          |
| :------------: | :----------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator  |
|                | The Gateway does not exist in the specified path             |
| Post condition | An error message is shown                                    |
|     Step#      | Description                                                  |
|       1        | The User requests to register a new Sensor                   |
|       2        | The System prompts the user for the required information     |
|       3        | The User provides the requested information                  |
|       4        | The System validates the data: the Gateway path is incorrect |
|       5        | The System shows an error message with an explanation        |

---

#### Use Case 17, UC17

##### FR5.2 Deletion of a sensor

| Actors involved  | User                                                                 |
| :--------------: | :------------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator          |
|                  | The Sensor to be deleted exists in the specified gateway and network |
|  Post condition  | The Sensor has been deleted from the system                          |
|                  | A confirmation message is shown                                      |
| Nominal Scenario | S17.1                                                                |
|     Variants     | NONE                                                                 |
|    Exceptions    | S17.2, S17.3                                                         |

##### Scenario S17.1

| Scenario S17.1 | Deletion of a sensor                                                      |
| :------------: | :------------------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin or an Operator               |
|                | The Sensor to be deleted exists in the specified gateway and network      |
| Post condition | The Sensor has been deleted from the system                               |
|                | A confirmation message is shown                                           |
|     Step#      | Description                                                               |
|       1        | The User requests to delete a Sensor                                      |
|       2        | The System prompts the user for confirmation                              |
|       3        | The User confirms the deletion                                            |
|       4        | The System validates the data: the Sensor exists in the specified network |
|       5        | The System deletes the Sensor                                             |
|       6        | The System shows a confirmation message                                   |

##### Scenario S17.2

| Scenario S17.2 | Attempted Sensor deletion without proper authentication                             |
| :------------: | :---------------------------------------------------------------------------------- |
|  Precondition  | The User is not logged or is logged as a Viewer                                     |
| Post condition | An error message is shown                                                           |
|     Step#      | Description                                                                         |
|       1        | The User requests to delete a Sensor                                                |
|       2        | The System blocks the operation because the User does not have the right privileges |
|       3        | The System shows an error message with an explanation                               |

##### Scenario S17.3

| Scenario S17.3 | Attempted Sensor deletion with non-existent sensor                                |
| :------------: | :-------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator                       |
|                | The Sensor to be deleted does not exist in the specified gateway or network       |
| Post condition | An error message is shown                                                         |
|     Step#      | Description                                                                       |
|       1        | The User requests to delete a Sensor                                              |
|       2        | The System prompts the user for confirmation                                      |
|       3        | The User confirms the deletion                                                    |
|       4        | The System validates the data: the Sensor does not exist in the specified network |
|       5        | The System shows an error message with an explanation                             |

---

#### Use case 18, UC18

##### FR5.3 Modification of a sensor

| Actors involved  | User                                                        |
| :--------------: | :---------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator |
|                  | The Sensor to be modified exists in the specified network   |
|  Post condition  | The Sensor has been updated with the new data               |
|                  | A confirmation message is shown                             |
| Nominal Scenario | S18.1                                                       |
|     Variants     | NONE                                                        |
|    Exceptions    | S18.2, S18.3, S18.4, S18.5                                  |

##### Scenario S18.1

| Scenario S18.1 | Modification of sensor details                              |
| :------------: | :---------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator |
|                | The Sensor to be modified exists in the specified network   |
| Post condition | The Sensor has been updated with the new data               |
|                | A confirmation message is shown                             |
|     Step#      | Description                                                 |
|       1        | The User requests to modify a Sensor                        |
|       2        | The System prompts the user for the required information    |
|       3        | The User provides the requested information                 |
|       4        | The System validates the data: all data is valid            |
|       5        | The System updates the Sensor                               |
|       6        | The System shows a confirmation message                     |

##### Scenario S18.2

| Scenario S18.2 | Attempted Sensor modification without proper authentication                         |
| :------------: | :---------------------------------------------------------------------------------- |
|  Precondition  | The User is not logged or is logged as a Viewer                                     |
| Post condition | An error message is shown                                                           |
|     Step#      | Description                                                                         |
|       1        | The User requests to modify a Sensor                                                |
|       2        | The System blocks the operation because the User does not have the right privileges |
|       3        | The System shows an error message with an explanation                               |

##### Scenario S18.3

| Scenario S18.3 | Attempted Sensor modification with MAC address already in use    |
| :------------: | :--------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator      |
|                | The new macAddress entered is already in use by another sensor   |
| Post condition | An error message is shown                                        |
|     Step#      | Description                                                      |
|       1        | The User requests to modify a Sensor                             |
|       2        | The System prompts the user for the required information         |
|       3        | The User provides the requested information                      |
|       4        | The System validates the data: the MAC address is already in use |
|       5        | The System shows an error message with an explanation            |

##### Scenario S18.4

| Scenario S18.4 | Attempted Sensor modification with invalid data                     |
| :------------: | :------------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin or an Operator         |
|                | The input data is invalid or incomplete                             |
| Post condition | An error message is shown                                           |
|     Step#      | Description                                                         |
|       1        | The User requests to modify a Sensor                                |
|       2        | The System prompts the user for the required information            |
|       3        | The User provides the requested information                         |
|       4        | The System validates the data: at least one invalid parameter found |
|       5        | The System shows an error message with an explanation               |

##### Scenario S18.5

| Scenario S18.5 | Attempted Sensor modification with invalid gateway path      |
| :------------: | :----------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator  |
|                | The Gateway does not exist in the specified path             |
| Post condition | An error message is shown                                    |
|     Step#      | Description                                                  |
|       1        | The User requests to modify a Sensor                         |
|       2        | The System prompts the user for the required information     |
|       3        | The User provides the requested information                  |
|       4        | The System validates the data: the Gateway path is incorrect |
|       5        | The System shows an error message with an explanation        |

---

#### Use case 19, UC19

##### FR5.4 Viewing sensor details

| Actors involved  | User                                                    |
| :--------------: | :------------------------------------------------------ |
|   Precondition   | The User is logged in the system with any role          |
|                  | The Sensor to be viewed exists in the specified network |
|  Post condition  | The details of the requested Sensor are displayed       |
| Nominal Scenario | S19.1                                                   |
|     Variants     | NONE                                                    |
|    Exceptions    | S19.2, S19.3                                            |

##### Scenario S19.1

| Scenario S19.1 | Viewing sensor details                                  |
| :------------: | :------------------------------------------------------ |
|  Precondition  | The User is logged in the system with any role          |
|                | The Sensor to be viewed exists in the specified network |
| Post condition | The details of the requested Sensor are displayed       |
|     Step#      | Description                                             |
|       1        | The User requests to view a Sensor's details            |
|       2        | The System validates the request                        |
|       3        | The System displays the Sensor details                  |

##### Scenario S19.2

| Scenario S19.2 | Attempted Sensor details viewing without authentication               |
| :------------: | :-------------------------------------------------------------------- |
|  Precondition  | The User is not logged in                                             |
| Post condition | An error message is shown                                             |
|     Step#      | Description                                                           |
|       1        | The User requests to view a Sensor's details                          |
|       2        | The System blocks the operation because the User is not authenticated |
|       3        | The System shows an error message with an explanation                 |

##### Scenario S19.3

| Scenario S19.3 | Attempted Sensor details viewing with non-existent sensor       |
| :------------: | :-------------------------------------------------------------- |
|  Precondition  | The User is logged in the system with any role                  |
|                | The Sensor to be viewed does not exist in the specified network |
| Post condition | An error message is shown                                       |
|     Step#      | Description                                                     |
|       1        | The User requests to view a Sensor's details                    |
|       2        | The System validates the request: the Sensor does not exist     |
|       3        | The System shows an error message with an explanation           |

---

#### Use case 20, UC20

##### FR5.5 Viewing all sensors in a specific gateway

| Actors involved  | User                                                                      |
| :--------------: | :------------------------------------------------------------------------ |
|   Precondition   | The User is logged in the system with any role                            |
|                  | The selected Gateway exists in the specified network                      |
|  Post condition  | The list of all sensors associated with the selected Gateway is displayed |
| Nominal Scenario | S20.1                                                                     |
|     Variants     | S20.2                                                                     |
|    Exceptions    | S20.3, S20.4                                                              |

##### Scenario S20.1

| Scenario S20.1 | Viewing list of sensors in a gateway                                      |
| :------------: | :------------------------------------------------------------------------ |
|  Precondition  | The User is logged in the system with any role                            |
|                | The selected Gateway exists in the specified network                      |
| Post condition | The list of all sensors associated with the selected Gateway is displayed |
|     Step#      | Description                                                               |
|       1        | The User requests to view all sensors in a specific Gateway               |
|       2        | The System validates the request                                          |
|       3        | The System displays the list of sensors with their main information       |

##### Scenario S20.2

| Scenario S20.2 | Viewing empty sensor list for a gateway                                  |
| :------------: | :----------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system with any role                           |
|                | The selected Gateway exists but has no associated sensors                |
| Post condition | An informational message about the absence of sensors is displayed       |
|     Step#      | Description                                                              |
|       1        | The User requests to view all sensors in a specific Gateway              |
|       2        | The System validates the request                                         |
|       3        | The System detects that there are no sensors associated with the Gateway |
|       4        | The System displays a message indicating no sensors are present          |

##### Scenario S20.3

| Scenario S20.3 | Attempted Sensor list viewing without authentication                  |
| :------------: | :-------------------------------------------------------------------- |
|  Precondition  | The User is not logged in                                             |
| Post condition | An error message is shown                                             |
|     Step#      | Description                                                           |
|       1        | The User requests to view all sensors in a specific Gateway           |
|       2        | The System blocks the operation because the User is not authenticated |
|       3        | The System shows an error message with an explanation                 |

##### Scenario S20.4

| Scenario S20.4 | Attempted Sensor list viewing with non-existent gateway      |
| :------------: | :----------------------------------------------------------- |
|  Precondition  | The User is logged in the system with any role               |
|                | The selected Gateway does not exist in the specified network |
| Post condition | An error message is shown                                    |
|     Step#      | Description                                                  |
|       1        | The User requests to view all sensors in a specific Gateway  |
|       2        | The System validates the request: the Gateway does not exist |
|       3        | The System shows an error message with an explanation        |

---

#### Use case 21, UC21

##### FR6.1 Storing of a sensor's measurement

| Actors involved  | Admin, Operator, System                                     |
| :--------------: | :---------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin or an Operator |
|                  | The specific sensor exists in the system                    |
|  Post condition  | The sensor measurement is saved in the system               |
| Nominal Scenario | S21.1                                                       |
|     Variants     | NONE                                                        |
|    Exceptions    | S21.2, S21.3, S21.4                                         |

##### Scenario S21.1

| Scenario S21.1 | Successful Saving of Sensor Measurement                       |
| :------------: | :------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin or an Operator   |
|                | The specific sensor exists in the system                      |
| Post condition | The sensor measurement is saved in the system                 |
|                | A confirmation message is shown                               |
|     Step#      | Description                                                   |
|       1        | The User requests to save a measurement for a specific sensor |
|       2        | The System prompts for the measurement data                   |
|       3        | The User provides the measurement data                        |
|       4        | The System validates the data: all data is valid              |
|       5        | The System saves the measurement in the database              |
|       6        | The System shows a confirmation message                       |

##### Scenario S21.2

| Scenario S21.2 | Invalid or Incomplete Measurement Data                              |
| :------------: | :------------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin or an Operator         |
|                | The specific sensor exists in the system                            |
| Post condition | An error message is shown                                           |
|     Step#      | Description                                                         |
|       1        | The User requests to save a measurement for a specific sensor       |
|       2        | The System prompts for the measurement data                         |
|       3        | The User provides incomplete or invalid measurement data            |
|       4        | The System validates the data: at least one invalid parameter found |
|       5        | The System shows an error message with an explanation               |

##### Scenario S21.3

| Scenario S21.3 | Save Measurement Without Proper Authentication                   |
| :------------: | :--------------------------------------------------------------- |
|  Precondition  | The User is not logged in or does not have Admin/Operator rights |
| Post condition | An error message is shown                                        |
|     Step#      | Description                                                      |
|       1        | The User attempts to save a measurement for a specific sensor    |
|       2        | The System blocks the operation due to insufficient privileges   |
|       3        | The System shows an error message with an explanation            |

##### Scenario S21.4

| Scenario S21.4 | Incorrect Sensor Path                                          |
| :------------: | :------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin or an Operator    |
|                | The specified sensor path is incorrect or does not exist       |
| Post condition | An error message is shown                                      |
|     Step#      | Description                                                    |
|       1        | The User requests to save a measurement for a specific sensor  |
|       2        | The System attempts to locate the sensor at the specified path |
|       3        | The System cannot find the sensor at the specified path        |
|       4        | The System shows an error message with an explanation          |

---

#### Use case 22, UC22

##### FR6.2 Visualize sensor measurements

| Actors involved  | User                                                              |
| :--------------: | :---------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator, or Viewer |
|                  | At least one Network, Gateway, and Sensor exist in the system     |
|  Post condition  | Sensor measurements displayed                                     |
| Nominal Scenario | S22.1                                                             |
|     Variants     | NONE                                                              |
|    Exceptions    | S22.2, S22.3, S22.4                                               |

##### Scenario S22.1

| Scenario S22.1 | Visualize measurements of a Sensor                                                  |
| :------------: | :---------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator, or Viewer                   |
|                | The Sensor must exist in the system                                                 |
| Post condition | Sensor measurements displayed                                                       |
|     Step#      | Description                                                                         |
|       1        | The User requests to visualize the measurements of a Sensor                         |
|       2        | The System processes the request: the Network/Gateway/Sensor path is correct        |
|       3        | The System displays the complete list of measurements taken by the specified Sensor |

##### Scenario S22.2

| Scenario S22.2 | Attempted to visualize Sensor measurements with invalid path                     |
| :------------: | :------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer                 |
| Post condition | An error message is shown                                                        |
|     Step#      | Description                                                                      |
|       1        | The User requests to visualize the measurements of a Sensor                      |
|       2        | The System processes the request: the Network/Gateway/Sensor path is not correct |
|       3        | The System shows an error message with an explanation                            |

##### Scenario S22.3

| Scenario S22.3 | Attempted to visualize Sensor measurements without authorization                                                                                       |
| :------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------- |
|  Precondition  | The User is not authenticated                                                                                                                          |
| Post condition | An error message is shown                                                                                                                              |
|     Step#      | Description                                                                                                                                            |
|       1        | The User requests to visualize the measurements of a Sensor                                                                                            |
|       2        | The System detects that the User is not authenticated in the system, so he doesn't have the necessary authorization to perform the requested operation |
|       3        | The System shows an error message with an explanation                                                                                                  |

##### Scenario S22.4

| Scenario S22.4 | Attempted to visualize Sensor measurements with invalid data                                                                       |
| :------------: | :--------------------------------------------------------------------------------------------------------------------------------- |
|  Precondition  | The input data provided (e.g. time interval) is entered in a non-standard or incorrect format, or mandatory parameters are missing |
|                | The User is logged in the system as an Admin, Operator or Viewer                                                                   |
| Post condition | An error message is shown                                                                                                          |
|     Step#      | Description                                                                                                                        |
|       1        | The user attempts to generate measurements without having filled in the required parameters or enters them in an incorrect format  |
|       2        | The System displays a message indicating the errors or missing data in the configuration form                                      |

---

#### Use case 23, UC23

##### FR6.3 Visualize statistics of a Sensor

| Actors involved  | User                                                             |
| :--------------: | :--------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator or Viewer |
|                  | At least one Network, Gateway, and Sensor exist in the system    |
|  Post condition  | Sensor statistics displayed                                      |
| Nominal Scenario | S23.1                                                            |
|     Variants     | NONE                                                             |
|    Exceptions    | S23.2, S23.3, S23.4                                              |

##### Scenario S23.1

| Scenario S23.1 | Visualize statistics of a Sensor                                             |
| :------------: | :--------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator, or Viewer            |
|                | The Sensor must exist in the system                                          |
| Post condition | Sensor statistics displayed                                                  |
|     Step#      | Description                                                                  |
|       1        | The User requests to visualize the statistics of a Sensor                    |
|       2        | The System processes the request: the Network/Gateway/Sensor path is correct |
|       3        | The System displays the statistics of measurements taken by the Sensor       |

##### Scenario S23.2

| Scenario S23.2 | Attempted to visualize Sensor statistics with invalid path                       |
| :------------: | :------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer                 |
| Post condition | An error message is shown                                                        |
|     Step#      | Description                                                                      |
|       1        | The User requests to visualize the statistics of a Sensor                        |
|       2        | The System processes the request: the Network/Gateway/Sensor path is not correct |
|       3        | The System shows an error message with an explanation                            |

##### Scenario S23.3

| Scenario S23.3 | Attempted to visualize Sensor statistics without authorization                                                                                         |
| :------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------- |
|  Precondition  | The User is not authenticated                                                                                                                          |
| Post condition | An error message is shown                                                                                                                              |
|     Step#      | Description                                                                                                                                            |
|       1        | The User requests to visualize the statistics of a Sensor                                                                                              |
|       2        | The System detects that the User is not authenticated in the system, so he doesn't have the necessary authorization to perform the requested operation |
|       3        | The System shows an error message with an explanation                                                                                                  |

##### Scenario S23.4

| Scenario S23.4 | Attempted to visualize Sensor statistics with invalid data                                                                         |
| :------------: | :--------------------------------------------------------------------------------------------------------------------------------- |
|  Precondition  | The input data provided (e.g. time interval) is entered in a non-standard or incorrect format, or mandatory parameters are missing |
|                | The User is logged in the system as an Admin, Operator, or Viewer                                                                  |
| Post condition | An error message is shown                                                                                                          |
|     Step#      | Description                                                                                                                        |
|       1        | The user attempts to generate statistics without having filled in the required parameters or enters them in an incorrect format    |
|       2        | The System displays a message indicating the errors or missing data in the configuration form                                      |

---

#### Use case 24, UC24

##### FR6.4 Specific Sensor Outlier Visualization

| Actors Involved  | User                                                             |
| :--------------: | :--------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator or Viewer |
|  Post condition  | Visualization of outliers for a specific sensor                  |
| Nominal Scenario | Scenario 24.1                                                    |
|     Variants     | NONE                                                             |
|    Exceptions    | Scenario 24.2, Scenario 24.3, Scenario 24.4                      |

##### Scenario 24.1

| Scenario 24.1  | Successful visualization of outliers for a specific sensor                     |
| :------------: | :----------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer               |
| Post condition | Visualization of outliers for a specific sensor                                |
|     Step#      | Description                                                                    |
|       1        | The User enters the code of the network to which the sensor's Gateway belongs  |
|       2        | The User enters the MAC address of the Gateway associated with the sensor      |
|       3        | The User enters the MAC address of the sensor for which to view outliers       |
|       4        | The System checks that the entered network, Gateway and sensor exist           |
|       5        | The System displays the outliers from the measurements of that specific sensor |

##### Scenario 24.2

| Scenario 24.2  | Attempted outlier visualization for non-existent sensor                       |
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

##### Scenario 24.3

| Scenario 24.3  | Attempted outlier visualization without proper authentication         |
| :------------: | :-------------------------------------------------------------------- |
|  Precondition  | The User is not logged in                                             |
| Post condition | Error message displayed                                               |
|     Step#      | Description                                                           |
|       1        | The User attempts to view outliers for a specific sensor              |
|       2        | The System blocks the operation because the User is not authenticated |
|       3        | The System displays an error message with an explanation              |

##### Scenario 24.4

| Scenario 24.4  | Attempted outlier visualization with invalid or incomplete input data          |
| :------------: | :----------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer               |
| Post condition | Error message displayed                                                        |
|     Step#      | Description                                                                    |
|       1        | The User enters incomplete or invalid data for the network, Gateway, or sensor |
|       2        | The System validates the input data                                            |
|       3        | The System detects that the input data is invalid or incomplete                |
|       4        | The System displays an error message with the problem description              |

---

#### Use case 25, UC25

##### FR6.5 Visualization of Measurements for a Set of Sensors

| Actors Involved  | User                                                             |
| :--------------: | :--------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator or Viewer |
|  Post condition  | Visualization of measurements for a set of sensors               |
| Nominal Scenario | Scenario 25.1                                                    |
|     Variants     | Scenario 25.5, Scenario 25.6                                     |
|    Exceptions    | Scenario 25.2, Scenario 25.3, Scenario 25.4                      |

##### Scenario 25.1

| Scenario 25.1  | Successful visualization of measurements for a set of sensors             |
| :------------: | :------------------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer          |
| Post condition | Visualization of measurements for a set of sensors                        |
|     Step#      | Description                                                               |
|       1        | The User enters the code of the network and the set of sensors to view    |
|       2        | The System checks that the network and all sensors in the set exist       |
|       3        | The System displays the measurements for the sensors in the specified set |

##### Scenario 25.2

| Scenario 25.2  | Attempted measurements visualization without proper authentication    |
| :------------: | :-------------------------------------------------------------------- |
|  Precondition  | The User is not logged in                                             |
| Post condition | Error message displayed                                               |
|     Step#      | Description                                                           |
|       1        | The User attempts to view measurements for a set of sensors           |
|       2        | The System blocks the operation because the User is not authenticated |
|       3        | The System displays an error message with an explanation              |

##### Scenario 25.3

| Scenario 25.3  | Attempted measurements visualization with non-existent network or sensor  |
| :------------: | :------------------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer          |
| Post condition | Error message displayed                                                   |
|     Step#      | Description                                                               |
|       1        | The User enters the code of the network and the set of sensors to view    |
|       2        | The System checks that the network and all sensors in the set exist       |
|       3        | The System detects that the network or at least one sensor does not exist |
|       4        | The System displays an error message with the problem description         |

##### Scenario 25.4

| Scenario 25.4  | Attempted measurements visualization with invalid or incomplete input data |
| :------------: | :------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer           |
| Post condition | Error message displayed                                                    |
|     Step#      | Description                                                                |
|       1        | The User enters incomplete or invalid data for the network or sensors      |
|       2        | The System validates the input data                                        |
|       3        | The System detects that the input data is invalid or incomplete            |
|       4        | The System displays an error message with the problem description          |

##### Scenario 25.5

| Scenario 25.5  | Visualization of all sensors in the network when empty set is provided                            |
| :------------: | :------------------------------------------------------------------------------------------------ |
|  Precondition  | The User is logged in the system as an Admin, Operator or Viewer                                  |
|                | The network exists and contains sensors                                                           |
| Post condition | Visualization of measurements for all sensors in the network                                      |
|     Step#      | Description                                                                                       |
|       1        | The User enters the code of the network but provides an empty set of sensors                      |
|       2        | The System checks that the network exists                                                         |
|       3        | The System detects that the set is empty and displays measurements for all sensors in the network |

##### Scenario 25.6

| Scenario 25.6  | Visualization of network with no sensors                                        |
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

#### Use Case 26, UC26

##### FR6.6 Visualization of statistics for a set of sensors in a specific network

| Actors involved  | User                                                                              |
| :--------------: | :-------------------------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator, or Viewer                 |
|                  | The selected network exists in the system                                         |
|  Post condition  | Statistics related to the requested sensors in the selected network are displayed |
| Nominal Scenario | S26.1                                                                             |
|     Variants     | S26.2, S26.6                                                                      |
|    Exceptions    | S26.3, S26.4, S26.5                                                               |

##### Scenario S26.1

| Scenario S26.1 | Visualization of sensor statistics                                   |
| :------------: | :------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system                                     |
|                | The selected network exists in the system                            |
| Post condition | The statistics are displayed to the User                             |
|     Step#      | Description                                                          |
|       1        | The User requests to view statistics and selects the desired network |
|       2        | The User selects one or more sensors within the network              |
|       3        | The System processes the data and generates statistics               |
|       4        | The System shows the statistics to the User                          |

##### Scenario S26.2

| Scenario S26.2 | Visualization of statistics for all sensors in a network                                     |
| :------------: | :------------------------------------------------------------------------------------------- |
|  Precondition  | The User doesn't select any specific sensor                                                  |
| Post condition | The System shows statistics for all sensors in the selected network                          |
|     Step#      | Description                                                                                  |
|       1        | The User requests to view statistics and selects only the network without specifying sensors |
|       2        | The System automatically selects all sensors associated with the network                     |
|       3        | The System generates and displays statistics for all sensors in the network                  |

##### Scenario S26.3

| Scenario S26.3 | Attempted statistics visualization without authentication                            |
| :------------: | :----------------------------------------------------------------------------------- |
|  Precondition  | The User is not logged in                                                            |
| Post condition | An error message is shown                                                            |
|     Step#      | Description                                                                          |
|       1        | The User attempts to access the "Statistics" section without being logged in         |
|       2        | The System blocks the operation because authentication is required                   |
|       3        | The System redirects to the login screen or shows an authentication required message |

##### Scenario S26.4

| Scenario S26.4 | Attempted statistics visualization with non-existent network or sensor                  |
| :------------: | :-------------------------------------------------------------------------------------- |
|  Precondition  | The selected network or at least one sensor in the list doesn't exist in the system     |
| Post condition | An error message is shown                                                               |
|     Step#      | Description                                                                             |
|       1        | The User selects a non-existent or removed network, or at least one non-existent sensor |
|       2        | The System validates the data: the network or sensor is not found                       |
|       3        | The System shows an error message with an explanation                                   |

##### Scenario S26.5

| Scenario S26.5 | Attempted statistics visualization with invalid input data                                                                 |
| :------------: | :------------------------------------------------------------------------------------------------------------------------- |
|  Precondition  | The input data provided (e.g., time interval) is in a non-standard or incorrect format or mandatory parameters are missing |
| Post condition | An error message is shown                                                                                                  |
|     Step#      | Description                                                                                                                |
|       1        | The User attempts to generate statistics without completing the required parameters or enters them in an incorrect format  |
|       2        | The System validates the data: at least one invalid parameter found                                                        |
|       3        | The System shows an error message that indicates the errors or missing data in the configuration form                      |

##### Scenario S26.6

| Scenario S26.6 | Attempted statistics visualization for a network with no sensors                           |
| :------------: | :----------------------------------------------------------------------------------------- |
|  Precondition  | The User doesn't select any specific sensor                                                |
|                | The selected network has no associated sensors                                             |
| Post condition | An informational message is shown                                                          |
|     Step#      | Description                                                                                |
|       1        | The User requests to view statistics and selects a network with no sensors                 |
|       2        | The System detects that the network has no sensors                                         |
|       3        | The System shows a message informing that there are no sensors to calculate statistics for |

---

#### Use Case 27, UC27

##### FR6.7 Visualization of outliers for a set of sensors in a specific network

| Actors involved  | User                                                                              |
| :--------------: | :-------------------------------------------------------------------------------- |
|   Precondition   | The User is logged in the system as an Admin, Operator, or Viewer                 |
|                  | The selected network exists in the system                                         |
|  Post condition  | Outliers detected for the selected sensors in the specified network are displayed |
| Nominal Scenario | S27.1                                                                             |
|     Variants     | S27.2, S27.6                                                                      |
|    Exceptions    | S27.3, S27.4, S27.5                                                               |

##### Scenario S27.1

| Scenario S27.1 | Visualization of sensor outliers                                                     |
| :------------: | :----------------------------------------------------------------------------------- |
|  Precondition  | The User is logged in the system                                                     |
|                | The selected network exists in the system                                            |
| Post condition | The outliers are displayed to the User                                               |
|     Step#      | Description                                                                          |
|       1        | The User requests to view measurements and selects the desired network               |
|       2        | The User selects one or more sensors to analyze                                      |
|       3        | The System analyzes the data and identifies any outliers (values outside thresholds) |
|       4        | The System shows the outliers found to the User                                      |

##### Scenario S27.2

| Scenario S27.2 | Visualization of outliers for all sensors in a network                    |
| :------------: | :------------------------------------------------------------------------ |
|  Precondition  | The User doesn't select any specific sensor                               |
| Post condition | The System shows outliers for all sensors in the selected network         |
|     Step#      | Description                                                               |
|       1        | The User selects only the network and leaves the sensor selection empty   |
|       2        | The System automatically includes all sensors associated with the network |
|       3        | The System analyzes and displays outliers for all sensors in the network  |

##### Scenario S27.3

| Scenario S27.3 | Attempted outlier visualization without authentication                         |
| :------------: | :----------------------------------------------------------------------------- |
|  Precondition  | The User is not logged in                                                      |
| Post condition | An error message is shown                                                      |
|     Step#      | Description                                                                    |
|       1        | The User attempts to access the "Measurements" section without being logged in |
|       2        | The System blocks the access and redirects to the login screen                 |
|       3        | The System shows an error message with an explanation                          |

##### Scenario S27.4

| Scenario S27.4 | Attempted outlier visualization with non-existent network or sensor                                |
| :------------: | :------------------------------------------------------------------------------------------------- |
|  Precondition  | The selected network or at least one sensor in the list doesn't exist in the system                |
| Post condition | An error message is shown                                                                          |
|     Step#      | Description                                                                                        |
|       1        | The User selects a non-existent or removed network, or at least one non-existent or removed sensor |
|       2        | The System validates the data: the network or sensor is not found                                  |
|       3        | The System shows an error message with an explanation                                              |

##### Scenario S27.5

| Scenario S27.5 | Attempted outlier search with invalid or incomplete data                                     |
| :------------: | :------------------------------------------------------------------------------------------- |
|  Precondition  | The data entered for outlier search is incomplete or invalid                                 |
| Post condition | An error message is shown                                                                    |
|     Step#      | Description                                                                                  |
|       1        | The User fills out the form with incorrect or missing data                                   |
|       2        | The System validates the data: at least one invalid parameter found                          |
|       3        | The System shows an error message requesting to correct or complete the necessary parameters |

##### Scenario S27.6

| Scenario S27.6 | Attempted outlier visualization for a network with no sensors                                     |
| :------------: | :------------------------------------------------------------------------------------------------ |
|  Precondition  | The User doesn't select any specific sensor                                                       |
|                | The selected network has no associated sensors                                                    |
| Post condition | An informational message is shown                                                                 |
|     Step#      | Description                                                                                       |
|       1        | The User requests to view measurements and selects a network with no sensors                      |
|       2        | The System detects that the network has no sensors to analyze                                     |
|       3        | The System shows a message informing that it's not possible to calculate outliers without sensors |

---

## Glossary

![Alt Text](images/glossary.png)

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

![Alt Text](images/system_design.png)

## Deployment Diagram

![Alt Text](images/deployment_diagram.png)
