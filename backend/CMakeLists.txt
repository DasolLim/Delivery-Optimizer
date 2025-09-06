cmake_minimum_required(VERSION 3.20) 
project(multi_stop_optimizer LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Point CMake to libpqxx config
set(libpqxx_DIR "C:/Users/david/vcpkg/installed/x64-windows/share/libpqxx")

# vcpkg toolchain handles PostgreSQL and other dependencies
find_package(libpqxx CONFIG REQUIRED)
find_package(nlohmann_json CONFIG REQUIRED)  # Added for JSON output

add_executable(backend main.cpp db.cpp tsp.cpp)

target_link_libraries(backend PRIVATE
    libpqxx::pqxx
    nlohmann_json::nlohmann_json  # Link nlohmann-json
)

if(MSVC)
  target_compile_definitions(backend PRIVATE _SILENCE_ALL_CXX17_DEPRECATION_WARNINGS)
endif()
