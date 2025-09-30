# Basic Inventory with REST API, Client (Express), Login and Database MySQL
This is an improved version of the university assignment from the Distributed Systems course. This project shows a Java REST API server connected to a basic MySQL database and an Express client.

### Prerequisites
To run this project is necessary:
 - **Eclipse** : IDE for compiling Java projects.
 - **Apache Tomcat** : Specifically version 9.
 - **Java** : SE 21 Archive.
 - **Node.js** : The software for initializing JS files on a server.
 - **node_modules** : Installed in client_node Package.
 - **MySQL** : RDBMS to create the DB.
 - **Visual Studio Code** : IDE for compiling the Client.
 - **Web Developer Tools** :  Eclipse MarketPlace, version 3.37.


### Installing
1. **Create the Database in MySQL Workbench**
   - Go to: `File > Open SQL Script...`
   - Import:
     - **bd-api-rest.sql**
   - Run the entire script

2. **Open the project in Eclipse**
   - Go to: `File > Open Projects from File System..`
   - Import:
     - **rest-producto-api**

3. **Create the server in Eclipse**
   - Navigate to: `Windows > Show View > Other..`
   - Open the **Servers** view
   - Right click inside and select: `New > Server`
   - Choose **Apache** and select version **9**
   - Eclipse will ask for the **Apache Software Foundation folder** with this version

4. **Add the projects to the server**
   - Add **rest-producto-api** to the server
   - Double-click the server to configure:
     - **HTTP port**
     - **Tomcat Admin port**

5. **Run the server**
   - Once configured, start the server
   - Open a browser (Google Chrome, etc.) and test the services:
      - **rest-producto-api**: [http://localhost:8080/rest-producto-api/api/productos](http://localhost:8080/rest-producto-api/api/productos)  

6. **Open the client in VSCode**
   - Go to: `File > Open Folder...`
   - Import:
     - **client_node**
   - Initialize the project:  
      ```bash
      npm init -y
   - Install the required modules in the server package:
      ```bash
      npm install express axios body-parser cors
   - Run the client script (located in the client_node package, index.js file):
      ```bash
      node index.js
   - Open a browser (Google Chrome, etc.) and start using the page:
      - [Register User Credentials](http://localhost:1808/registro.html)
   - (Extra) Remember, if there is any error in the connection to the database, you must verify that the DB properties are the same as those of your DB, they are located on the Java server in `src > main > resources > db.properties`, to enter the page you must create your credentials.

## Usage
You can use this project as a learning tool or to familiarize yourself with this technology. It's interesting to see how a system stores information in a database, but it first goes through the business logic in Java, protecting the information with JWT, and also the presentation layer that users or clients see. Do not use it for commercial purposes.

## Acknowledgments
I created this, many thanks to my teacher Gerardo Sarmiento for his teachings.