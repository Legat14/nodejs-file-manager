# nodejs-file-manager

A simple file manager created as part of the Rolling Scopes School courses

To start the file manager type `npm run start -- --username=your_username` into console
Replace your_username with your actually user name

## Available commands:

- cd path_to_directory - change directory
- up - change directory one folder up
- ls - print all folders and files of the current location
- cat path_to_file - print file content
- add new_file_name - create new file
- mkdir new_directory_name - create new folder
- rn path_to_file new_filename - rename folder
- cp path_to_file path_to_new_directory - copy file (the file won't be copied if source file doesn't exist or destination file already exists)
- mv path_to_file path_to_new_directory - move file (the file won't be moved if source file doesn't exist or destination file already exists)
- rm path_to_file - delete file
- os --EOL - print End of line marker
- os --cpus - print information about logical CPUs
- os --homedir - print home directory
- os --username - print user name
- os --architecture - print CPU architecture
- hash path_to_file - print file hash
- compress path_to_file path_to_destination - compress file
- decompress path_to_file path_to_destination - decompress file
- .exit - shut down the File Manager
