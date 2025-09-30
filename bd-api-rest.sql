create database tienda;

use tienda;

create table usuarios (
    id INT NOT NULL AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    primary key (id)
);

create table productos(
id		int not null auto_increment,
nombre	varchar(40) not null,
precio 	decimal(10,2) not null,
stock	int not null,

primary key (id)
);

select*from productos;
select*from usuarios;