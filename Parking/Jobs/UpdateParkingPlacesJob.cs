using Microsoft.Extensions.Configuration;
using Npgsql;
using Quartz;
using System.Threading.Tasks;

namespace Parking.Jobs
{
    public class UpdateParkingPlacesJob : IJob
    {
        private readonly IConfiguration _configuration;

        public UpdateParkingPlacesJob(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public async Task Execute(IJobExecutionContext context)
        {
            string connectionString = _configuration.GetConnectionString("DefaultConnection");

            using (var connection = new NpgsqlConnection(connectionString))
            {
                await connection.OpenAsync();

                string query = @"
                    UPDATE ""ParkingPlaces""
                    SET ""IsFree"" = CASE
                        WHEN (o.""EndDate"" IS NULL) AND (o.""IsDelay"" = false) THEN false
                        ELSE true
                    END
                    FROM ""Orders"" o
                    WHERE ""ParkingPlaces"".""Id"" = o.""ParkingPlaceId"";";

                using (var command = new NpgsqlCommand(query, connection))
                {
                    await command.ExecuteNonQueryAsync();
                }
            }
        }
    }
}
