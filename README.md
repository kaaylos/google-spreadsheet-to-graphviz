# google-spreadsheet-to-graphviz
Simple Google Appscript script that takes the contents of a Google spreadsheet (in this case a list of students and their supervisors) and turns it into a graphviz .dot file and emails it to someone (since saving files is a in appscript pain)

This is not 'productised'! It shouldn't break anything if you run it 'as is' but it almost certainly won't do what you want...

Add an extension then paste the code into the script window (there's probably a better way to do that, but I'm too lazy to find it). Run it by executing the 'main' function. It will read the assosiated spreadsheet, create a .dot file as a string, then emai it to the supplied email address (since it's hard to save as a file and/or copy/paste). This can then be turned into a spring diagramme using one of the GraphViz tools (I used neato).

The data matches my particular spreadsheet, so a node is created for every unique entry in column A, D, E and F. Assosiations are then drawn between the entities in column A, and the entities in the other columns. A 'strong' assosiation is made between A and D, a 'weak' assosiation is made between A and F, and an 'medium' between A and E... The context for my use case is that Column A is a list of students, and columns D, E, and F are their primary, secondard, and tertuary supervisors respectively.
