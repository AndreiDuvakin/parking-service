[🇷🇺 Русский](README_RU.md)

# ParkingService

This project was developed by the team during an intensive web development course at MMK-Informservice. Application
simulates car parking management - this was the main task of the intensive course.

API Available at [api.parking.numerum.team](https://api.parking.numerum.team)  
WEB Available at [parking.numerum.team](https://parking.numerum.team)

## ATTENTION

Due to inexperience in ASP.NET development, connection strings to the data paragraph had to be placed directly in the code, fragments,
which contained confidential data were removed from the repository.

## API

The backend is written in C# ASP.NET, we used it for the first time due to intensive regulations,
therefore, the application architecture and some design decisions may look awkward.

## WEB

The client part is made in React. This is my first experience with React.

## K8S

K8S manifests have been created for the application; to launch you need to do the following:

### Launching the API

```bash
helm upgrade --install parking-api-app k8s/helm/parking-api --namespace parking-api --create-namespace
```

### WEB launch

```bash
helm upgrade --install parking-web-app k8s/helm/parking-web --namespace parking-web --create-namespace
```

## License
MIT. See file [LICENSE](LICENSE).