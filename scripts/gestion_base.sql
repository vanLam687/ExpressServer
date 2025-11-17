-- MySQL dump 10.13  Distrib 8.0.41, for Win64 (x86_64)
--
-- Host: localhost    Database: gestion_base
-- ------------------------------------------------------
-- Server version	8.0.41

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `alumnos`
--

DROP TABLE IF EXISTS `alumnos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `alumnos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `id_usuario` int NOT NULL,
  `f_alta` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `usu_alta` varchar(100) NOT NULL,
  `f_baja` datetime DEFAULT NULL,
  `usu_baja` varchar(100) DEFAULT NULL,
  `f_modif` datetime DEFAULT NULL,
  `usu_modif` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `id_usuario` (`id_usuario`),
  CONSTRAINT `alumnos_ibfk_1` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `alumnos`
--

LOCK TABLES `alumnos` WRITE;
/*!40000 ALTER TABLE `alumnos` DISABLE KEYS */;
INSERT INTO `alumnos` VALUES (1,4,'2025-06-25 00:55:45','van',NULL,NULL,'2025-06-25 16:07:55','van'),(3,5,'2025-06-25 13:03:29','van',NULL,NULL,'2025-06-25 16:12:36','van'),(4,6,'2025-06-25 13:36:23','van','2025-06-25 16:24:05','van','2025-06-25 16:23:42','van'),(5,7,'2025-06-28 10:33:36','van',NULL,NULL,NULL,NULL),(6,8,'2025-06-28 12:09:14','van',NULL,NULL,NULL,NULL);
/*!40000 ALTER TABLE `alumnos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `carreras`
--

DROP TABLE IF EXISTS `carreras`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `carreras` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `nombre` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carreras`
--

LOCK TABLES `carreras` WRITE;
/*!40000 ALTER TABLE `carreras` DISABLE KEYS */;
INSERT INTO `carreras` VALUES (2,'Administracion de empresas'),(1,'Analista de Sistemas'),(3,'Desarrollo humano');
/*!40000 ALTER TABLE `carreras` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `inscripciones`
--

DROP TABLE IF EXISTS `inscripciones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `inscripciones` (
  `id` int NOT NULL AUTO_INCREMENT,
  `id_alumno` int NOT NULL,
  `id_materia` int NOT NULL,
  `f_alta` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `usu_alta` varchar(100) NOT NULL,
  `f_baja` datetime DEFAULT NULL,
  `usu_baja` varchar(100) DEFAULT NULL,
  `f_modif` datetime DEFAULT NULL,
  `usu_modif` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `id_alumno` (`id_alumno`),
  KEY `id_materia` (`id_materia`),
  CONSTRAINT `inscripciones_ibfk_1` FOREIGN KEY (`id_alumno`) REFERENCES `alumnos` (`id`),
  CONSTRAINT `inscripciones_ibfk_2` FOREIGN KEY (`id_materia`) REFERENCES `materias` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `inscripciones`
--

LOCK TABLES `inscripciones` WRITE;
/*!40000 ALTER TABLE `inscripciones` DISABLE KEYS */;
INSERT INTO `inscripciones` VALUES (1,1,2,'2025-06-25 16:37:35','van','2025-06-25 17:05:03','van',NULL,NULL),(2,5,4,'2025-06-28 10:42:12','van','2025-06-28 11:37:49','van',NULL,NULL),(3,5,1,'2025-06-28 12:27:24','van','2025-06-28 12:28:48','van',NULL,NULL),(4,1,1,'2025-06-28 12:33:47','van',NULL,NULL,NULL,NULL);
/*!40000 ALTER TABLE `inscripciones` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `materias`
--

DROP TABLE IF EXISTS `materias`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `materias` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `id_carrera` int NOT NULL,
  `f_alta` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `usu_alta` varchar(100) NOT NULL,
  `f_baja` datetime DEFAULT NULL,
  `usu_baja` varchar(100) DEFAULT NULL,
  `f_modif` datetime DEFAULT NULL,
  `usu_modif` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `id_carrera` (`id_carrera`),
  CONSTRAINT `materias_ibfk_1` FOREIGN KEY (`id_carrera`) REFERENCES `carreras` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `materias`
--

LOCK TABLES `materias` WRITE;
/*!40000 ALTER TABLE `materias` DISABLE KEYS */;
INSERT INTO `materias` VALUES (1,'Base de datos 2',1,'2025-06-25 14:51:43','van',NULL,NULL,NULL,NULL),(2,'Progamacion 2',1,'2025-06-25 14:52:06','van',NULL,NULL,'2025-06-25 15:09:41','van'),(3,'Administracion general',2,'2025-06-25 15:13:32','van','2025-06-25 15:15:28','van','2025-06-25 15:14:33','van'),(4,'Analisis en nuevas tecnologias',1,'2025-06-28 10:38:47','admin',NULL,NULL,'2025-06-28 10:40:05','van'),(5,'Taller de programacion 2',1,'2025-06-28 12:24:01','van','2025-06-28 12:25:35','van','2025-06-28 12:24:52','van');
/*!40000 ALTER TABLE `materias` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `roles`
--

DROP TABLE IF EXISTS `roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `roles` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(50) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `nombre` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `roles`
--

LOCK TABLES `roles` WRITE;
/*!40000 ALTER TABLE `roles` DISABLE KEYS */;
INSERT INTO `roles` VALUES (1,'Administrador'),(3,'Alumno'),(2,'Coordinador');
/*!40000 ALTER TABLE `roles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuarios` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `mail` varchar(150) NOT NULL,
  `username` varchar(50) NOT NULL,
  `contrasenia` varchar(300) NOT NULL,
  `id_rol` int NOT NULL,
  `f_alta` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `usu_alta` varchar(100) NOT NULL,
  `f_baja` datetime DEFAULT NULL,
  `usu_baja` varchar(100) DEFAULT NULL,
  `f_modif` datetime DEFAULT NULL,
  `usu_modif` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `mail` (`mail`),
  UNIQUE KEY `username` (`username`),
  KEY `id_rol` (`id_rol`),
  CONSTRAINT `usuarios_ibfk_1` FOREIGN KEY (`id_rol`) REFERENCES `roles` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuarios`
--

LOCK TABLES `usuarios` WRITE;
/*!40000 ALTER TABLE `usuarios` DISABLE KEYS */;
INSERT INTO `usuarios` VALUES (1,'Vanina','vaninalam@gmail.com','van','$2b$10$c1vkEZWtBLvqgwuaxZ1c9udB4KrsrMAszsEhsjLpF0gqzLkT7.OBm',1,'2025-06-24 22:37:51','ninalamas',NULL,NULL,NULL,NULL),(3,'Nicolas','microlax@gmail.com','nico','$2b$10$oZYA8aze7/WwuK8dhgi0OONdO4qpzpEH.jU/3B17dkdc/HGBRirMO',2,'2025-06-24 23:48:28','van',NULL,NULL,NULL,NULL),(4,'Juan Jose Orellana Pismante','popakurumi@gmail.com','popa','$2b$10$m0mZsyBBaDqXEuqxObArB.f8rtB/lN9fxF8ugxYVwIjZ/iMt4VJd.',3,'2025-06-25 00:27:30','van',NULL,NULL,NULL,NULL),(5,'Juan Jose','josejose@mail.com','claudita','$2b$10$KXn3gSlTwiWrc/GS36QeiO195eOsBwj5Ych85TU4zGrD3UJ9KeLKe',3,'2025-06-25 12:10:42','van',NULL,NULL,'2025-06-28 10:37:16','van'),(6,'clauv2quenoborredeusuarios','cccc@gmail.com','ccc','$2b$10$UIaJOzBC/8pTFyZY6zrUE.Aoyp95jAN2TU2Ixl13au4EoVlEQmVEi',3,'2025-06-25 13:35:07','van',NULL,NULL,'2025-06-25 13:37:43','van'),(7,'Juan','juan@gmail.com','juancito','$2b$10$SqBOSZv4kGZmlm6QMaF58eXPeMfLvkByz2IrdHIlJxz7XICe5ezou',3,'2025-06-28 10:32:28','van',NULL,NULL,NULL,NULL),(8,'Kiaraa','kiaraaaa@gmail.com','kia','$2b$10$7BVUaLYlnsc2GsdkiKXXiOBuvnlAjiVMnPKEZjTecXul000zTzE22',3,'2025-06-28 12:04:22','van',NULL,NULL,'2025-06-28 12:12:29','van');
/*!40000 ALTER TABLE `usuarios` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-06-28 12:41:55
