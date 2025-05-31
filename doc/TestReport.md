# Test Report

<The goal of this document is to explain how the application was tested, detailing how the test cases were defined and what they cover>

# Contents

- [Test Report](#test-report)
- [Contents](#contents)
- [Dependency graph](#dependency-graph)
- [Integration approach](#integration-approach)
- [Tests](#tests)
- [Coverage](#coverage)
  - [Coverage of FR](#coverage-of-fr)
  - [Coverage white box](#coverage-white-box)

# Dependency graph

     <report the here the dependency graph of EzElectronics>

# Integration approach

    <Write here the integration sequence you adopted, in general terms (top down, bottom up, mixed) and as sequence

    (ex: step1: unit A, step 2: unit A+B, step 3: unit A+B+C, etc)>

    <Some steps may  correspond to unit testing (ex step1 in ex above)>

    <One step will  correspond to API testing, or testing unit route.js>

# Tests

<in the table below list the test cases defined For each test report the object tested, the test level (API, integration, unit) and the technique used to define the test case (BB/ eq partitioning, BB/ boundary, WB/ statement coverage, etc)> <split the table if needed>

|         Test case name         |      Object(s) tested      |    Test level    |    Technique used    |
| :----------------------------: | :------------------------: | :--------------: | :------------------: |
|         Create Network         |     Network Repository     |    Unit test     |                      |
|        Get All Networks        |     Network Repository     |    Unit test     |                      |
|       Get Network By Code      |     Network Repository     |    Unit test     |                      |
|         Update Network         |     Network Repository     |    Unit test     |                      |
|         Delete Network         |     Network Repository     |    Unit test     |                      |
|         Create Gateway         |     Gateway Repository     |    Unit test     |                      |
|  Get  All Gateways By Network  |     Gateway Repository     |    Unit test     |                      |
|       Get Gateway By Mac       |     Gateway Repository     |    Unit test     |                      |
|         Update Gateway         |     Gateway Repository     |    Unit test     |                      |
|         Delete Gateway         |     Gateway Repository     |    Unit test     |                      |
|         Create Sensor          |     Sensor  Repository     |    Unit test     |                      |
|   Get All Sensors By Gateway   |     Sensor  Repository     |    Unit test     |                      |
|        Get Sensor By Mac       |     Sensor  Repository     |    Unit test     |                      |
|         Update Sensor          |     Sensor  Repository     |    Unit test     |                      |
|         Delete Sensor          |     Sensor  Repository     |    Unit test     |                      |
|       Store Measurement        |   Measurement Repository   |    Unit test     |                      |
| Get  Measurements Of A Network |   Measurement Repository   |    Unit test     |                      |
|    Get Outliers By Network     |   Measurement Repository   |    Unit test     |                      |
|   Get Measurements By Sensor   |   Measurement Repository   |    Unit test     |                      |
|     Get Outliers By Sensor     |   Measurement Repository   |    Unit test     |                      |
|          Create User           |       User Repository      |    Unit test     |                      |
|       Find User By Name        |       User Repository      |    Unit test     |                      |
|          Delete User           |       User Repository      |    Unit test     |                      |
|       Create NetworkDTO        |       Network Service      |    Unit test     |                      |
|     Map Network DTO to DAO     |       Network Service      |    Unit test     |                      |
|       Create GatewayDTO        |       Gateway Service      |    Unit test     |                      |
|     Map Gateway DTO to DAO     |       Gateway Service      |    Unit test     |                      |
|       Create SensorDTO         |       Sensor  Service      |    Unit test     |                      |
|     Map Sensor DTO to DAO      |       Sensor  Service      |    Unit test     |                      |





# Coverage

## Coverage of FR

<Report in the following table the coverage of functional requirements and scenarios(from official requirements) >

| Functional Requirement or scenario | Test(s) |
| :--------------------------------: | :-----: |
|                FRx                 |         |
|                FRy                 |         |
|                ...                 |         |

## Coverage white box

Report here the screenshot of coverage values obtained with jest-- coverage
