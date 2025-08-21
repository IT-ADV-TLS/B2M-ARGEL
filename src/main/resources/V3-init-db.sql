--Liquidbase formatted SQL
-- Changelog 1
INSERT INTO dbo.Argel_Parametres (id, code, libelle, valeur) VALUES (1, 'GENUSER', 'Nom d''utilisateur pour se connecter à Generix', 'AVANCIA');
-- Changelog 2
INSERT INTO dbo.Argel_Parametres (id, code, libelle, valeur) VALUES (2, 'GENPASSWORD', 'Mot de passe pour se connecter à Generix', '9?6eiJ239,*bVM');
-- Changelog 3
INSERT INTO dbo.Argel_Parametres (id, code, libelle, valeur) VALUES (3, 'GENLOGINURL', 'URL de connexion à Generix', 'https://eventest.ocs.generix.biz/Rest/AuthenticationService.svc/Login602');
-- Changelog 4
INSERT INTO dbo.Argel_Parametres (id, code, libelle, valeur) VALUES (4, 'GENLOGOUTURL', 'URL de déconnexion de Generix', 'https://eventest.ocs.generix.biz/Rest/AuthenticationService.svc/Logout');
-- Changelog 5
INSERT INTO dbo.Argel_Parametres (id, code, libelle, valeur) VALUES (5, 'GENREFRESHURL', 'URL de rafraichissement de Generix', 'https://eventest.ocs.generix.biz/Rest/AuthenticationService.svc/RefreshToken');
-- Changelog 6
INSERT INTO dbo.Argel_Parametres (id, code, libelle, valeur) VALUES (6, 'GENANIMCLIENTURL', 'URL de récupération des animations client', 'https://eventest.ocs.generix.biz/Rest/SalesBoosterService.svc/GetSalesBoosterMarketingAnimation502');
-- Changelog 7
INSERT INTO dbo.Argel_Parametres (id, code, libelle, valeur) VALUES (7, 'GENMANAGEANIMURL', 'URL de gestion des animations', 'https://eventest.ocs.generix.biz/Rest/MarketingAnimationService.svc/ManageMarketingAnimation602');
-- Changelog 8
INSERT INTO dbo.Argel_Parametres (id, code, libelle, valeur) VALUES (8, 'GENCANCELANIMURL', 'URL d''annulation des animations', 'https://eventest.ocs.generix.biz/Rest/MarketingAnimationService.svc/CancelMarketingAnimation422');
-- Changelog 9
INSERT INTO dbo.Argel_Parametres (id, code, libelle, valeur) VALUES (9, 'WSCLI', 'URL de recherche client par code', 'https://wsargel-dev.even.fr/Argel/Client');
-- Changelog 10
INSERT INTO dbo.Argel_Parametres (id, code, libelle, valeur) VALUES (10, 'WSTNCP', 'URL de recherche client par tel, nom et code postal', 'https://wsargel-dev.even.fr/Argel/Client/Recherche');
-- Changelog 11
INSERT INTO dbo.Argel_Parametres (id, code, libelle, valeur) VALUES (11, 'WSTOURCLI', 'URL de recherche tournées par client', 'https://wsargel-dev.even.fr/Argel/Tournee/Livre/cli');
-- Changelog 12
INSERT INTO dbo.Argel_Parametres (id, code, libelle, valeur) VALUES (12, 'WSTOURCPCI', 'URL de recherche tournées par code iris et code postal', 'https://wsargel-dev.even.fr/Argel/Tournee/Iris');
-- Changelog 13
INSERT INTO dbo.Argel_Parametres (id, code, libelle, valeur) VALUES (13, 'WSLCOMCLI', 'URL de recherche commandes par client', 'https://wsargel-dev.even.fr/Argel/Listecommandes');
-- Changelog 14
INSERT INTO dbo.Argel_Parametres (id, code, libelle, valeur) VALUES (14, 'WSDCOM', 'URL de recherche détail commande', 'https://wsargel-dev.even.fr/Argel/Detailcommande');
-- Changelog 15
INSERT INTO dbo.Argel_Parametres (id, code, libelle, valeur) VALUES (15, 'WSAPIKEY', 'Clé d''API pour les appels WS', 'JkLmNo-4PrsTu-VwXyZa-BcD5Ef');
