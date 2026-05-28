# Parking

Данный проект был разработан командой Numerum во время интенсива по веб разработке в ММК-Информсервис. Приложение
моделирует управление парковкой для автомобилей - это было основным заданием интенсива.

API Доступно по адресу [api.parking.numerum.team](https://api.parking.numerum.team)  
WEB Доступно по адресу [parking.numerum.team](https://parking.numerum.team)

Репозиторий API: https://github.com/AndreiDuvakin/Parking.git
Репозиторий WEB: https://github.com/AndreiDuvakin/ParkingWeb.git

## ВНИМАНИЕ

Ввиде неопытности в разработке на ASP.NET строки подключения к абзе данных пришлось разместить прямо в коде, фрагменты,
в которых содержались конфиденциальные данные были убраны из репозитория.

## API

Бэкэнд написан на C# ASP.NET, мы использовали его первый и скорее всего последний раз из-за регламента интенсива,
поэтому архитектура приложения и некоторые решения при разработке могут выглядеть неуклюже.

## WEB

Клиентская часть выполнена на React.

## K8S

Для приложения созданы манифесты K8S, для запуска необходимо проделать следующее:

### Запуск API

```bash
helm upgrade --install parking-api-app k8s/helm/parking-api --namespace parking-api --create-namespace
```

### Запуск WEB

```bash
helm upgrade --install parking-web-app k8s/helm/parking-web --namespace parking-web --create-namespace
```