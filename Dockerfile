# Используем официальный образ .NET для сборки
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /app

# Копируем sln и csproj файлы и восстанавливаем зависимости
COPY Parking.sln ./
COPY Application/Parking.Application.Interfaces/*.csproj ./Application/Parking.Application.Interfaces/
COPY Domain/Parking.Domain.Core/*.csproj ./Domain/Parking.Domain.Core/
COPY Domain/Parking.Domain.DTO/*.csproj ./Domain/Parking.Domain.DTO/
COPY Domain/Parking.Domain.Interfaces/*.csproj ./Domain/Parking.Domain.Interfaces/
COPY Infrastructure/Parking.Infrastructure.Business/*.csproj ./Infrastructure/Parking.Infrastructure.Business/
COPY Infrastructure/Parking.Infrastructure.Data/*.csproj ./Infrastructure/Parking.Infrastructure.Data/
COPY Parking/Parking.csproj ./Parking/
RUN dotnet restore

# Копируем остальные файлы и билдим приложение
COPY . .
RUN dotnet publish -c Release -o out

# Используем официальный образ .NET для запуска
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime
WORKDIR /app

# Копируем опубликованные файлы и SSL сертификаты
COPY --from=build /app/out .
COPY ssl /ssl

# Настраиваем порты и переменные среды для HTTPS
EXPOSE 5000
ENV ASPNETCORE_URLS=https://+:5001;http://+:5000
ENV ASPNETCORE_Kestrel__Certificates__Default__Path=/ssl/aspnetcore.crt
ENV ASPNETCORE_Kestrel__Certificates__Default__KeyPath=/ssl/aspnetcore.key

ENTRYPOINT ["dotnet", "Parking.dll"]
