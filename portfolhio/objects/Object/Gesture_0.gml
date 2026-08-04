var json_file = file_text_open_read(working_directory + "portfoilo.json")
var json_string = ""

while (!file_text_eof(json_file)) {
	json_string += file_text_read_string(json_file)
	file_text_readln(json_file)
}

file_text_close(json_file)

var json_data = json_parse(json_string)

done = 1