using Microsoft.Extensions.Configuration;
using Npgsql;
using Quartz;
using System.Threading.Tasks;

namespace Parking.Jobs
{
    public class UpdateServiceTableJob : IJob
    {
        private readonly IConfiguration _configuration;

        public UpdateServiceTableJob(IConfiguration configuration)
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
                    UPDATE order
                    SET isDelay = CASE
                        WHEN start_date + INTERVAL '1 day' * pait_day < current_timestamp THEN true
                        ELSE false
                    END";

                using (var command = new NpgsqlCommand(query, connection))
                {
                    await command.ExecuteNonQueryAsync();
                }
            }
        }
    }
}
