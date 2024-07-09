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
                    WITH orders_table AS (
                    SELECT ""o"".""ParkingPlaceId"" 
                    FROM ""Orders"" ""o""
                    WHERE ""o"".""EndDate"" = '-infinity' AND ""o"".""IsDelay"" = false
                    )
                    UPDATE ""ParkingPlaces""
                    SET ""IsFree"" = CASE 
                        WHEN ""ParkingPlaces"".""Id"" IN (SELECT ""ParkingPlaceId"" FROM orders_table) THEN false 
                        ELSE true 
                    END;";

                using (var command = new NpgsqlCommand(query, connection))
                {
                    await command.ExecuteNonQueryAsync();
                }
            }
        }
    }
}
