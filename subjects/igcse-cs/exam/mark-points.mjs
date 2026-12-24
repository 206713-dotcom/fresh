// Mark-scheme points for the written questions (questions.mjs), one list per criterion, in the criteria's order.
// Each point is one mark, in Cambridge style: short, "/" between alternative words, (brackets) for optional detail.
// A point written as a list is a set of whole alternatives: any one of them earns it.
// The on-device marker checks each point yes or no (../../english/marker-worker.mjs); a criterion earns at most its cap.
export const markPoints = {
  packet: [
    [['packets (may) take different routes through the network', 'packets meet different delays / congestion on the way']],
    ['each packet (header) holds a sequence number / packet number', ['the receiver puts the packets back in order using their sequence numbers', 'the receiver reassembles the packets into the original message']],
  ],
  sensors: [
    [['the sensor measures the moisture', 'the sensor sends readings / data to the processor'], 'the processor compares the reading with a stored value / threshold'],
    [['the processor sends a signal to an actuator', 'the actuator opens a valve / starts the pump', 'the processor / actuator turns on the water'], ['readings are taken continually / repeatedly', 'the valve is closed / the water is turned off when the soil is moist enough']],
  ],
  backups: [
    [['synchronisation keeps the two copies the same', 'synchronisation copies every change to the other copy'], 'deleting a file also deletes it from the synchronised copy', 'a versioned backup keeps older versions / snapshots from earlier times'],
    [['the deleted file can be restored / recovered from the backup', 'the file can be got back from an earlier version / snapshot'], 'a separate backup is still there if the original storage / device fails or is lost'],
  ],
  search: [
    ['linear search checks each item in turn / one by one', 'linear search works on unsorted data'],
    ['binary search needs the data to be sorted', 'binary search compares the target with the middle item', ['binary search discards / ignores the half that cannot hold the target', 'binary search splits / halves the list each time']],
    [['binary search is better / faster for a large sorted list because it halves the search each time', 'binary search is faster because it needs fewer comparisons']],
  ],
  sample: [
    ['the sound is measured / sampled at regular (time) intervals', 'each sample is rounded to the nearest (amplitude) level / quantised', 'each sample is stored as a binary number'],
    [['a higher sample rate gives better quality', 'a higher sample rate gives a closer match to the original sound'], ['a higher sample rate makes the file larger', 'a higher sample rate stores more samples per second']],
    [['a higher bit depth gives better quality', 'a higher bit depth gives more amplitude levels / more accurate samples'], ['a higher bit depth makes the file larger', 'with a higher bit depth each sample uses more bits']],
  ],
  inventory: [
    ['item code is stored as a string / text', 'description is stored as a string / text', 'unit price is stored as a real / decimal / currency', ['quantity is stored as an integer', 'discontinued is stored as a Boolean']],
    ['item code is the primary key', 'the item code is unique / identifies each item'],
    ['the query checks that discontinued is false / No', 'the query checks that quantity is less than 5, joined to the other condition with AND'],
  ],
  parity: [
    ['the receiver counts the 1 bits', 'an odd number of 1s means there is an error'],
    [['if two bits change, the error is not detected', 'an even number of bit errors is not detected', 'parity cannot show which bit is wrong']],
  ],
  validation: [
    ['a range check is used', 'the range check rejects an age below 11 or above 18 / only accepts 11 to 18'],
    [['double entry: the age is entered twice', 'a visual check against the original document'], ['the two entries are compared and a mismatch is flagged', 'the data is compared with the original and corrected']],
  ],
  compression: [
    [['lossy compression removes data permanently', 'with lossy compression the original cannot be restored'], ['lossy compression makes the file smaller', 'lossy makes the file smaller', 'lossy compression may lower the quality'], ['lossless compression lets the original be restored exactly', 'lossless compression loses no data']],
    [['lossy is used for the previews because smaller files stream faster', 'lossy is used for the previews because the files are smaller', 'lossy is used for the previews because it uses less bandwidth'], ['lossless is used for the studio masters because no quality / data is lost', 'lossless is used for the masters because they are edited later']],
  ],
  cpu: [
    [['the address in the PC is copied to the MAR', 'the address is copied from the PC to the MAR'], ['the instruction at that address is fetched / copied into the MDR', 'the instruction is fetched from memory into the MDR'], ['the instruction is copied from the MDR to the CIR', 'the instruction goes from the MDR to the CIR'], ['the PC is incremented', 'the PC moves on to the next instruction']],
    [['the control unit decodes the instruction', 'the instruction is decoded'], ['the instruction is executed', 'control signals are sent', 'the ALU carries out the operation']],
  ],
  storage: [
    ['a hard disk stores data magnetically', ['an SSD stores data in flash memory', 'an SSD stores data electronically']],
    ['an SSD reads and writes / accesses data faster than a hard disk', ['a hard disk is slower because the read head must move', 'a hard disk is slower because the platter must spin round to the data'], 'a hard disk has moving parts so it can be damaged by knocks', 'an SSD has no moving parts so it is more durable'],
    [['an SSD is best for the field laptop because it withstands movement / bumps', 'an SSD is best for the field laptop because it is faster / lighter / uses less power']],
  ],
  tests: [
    ['an invalid input (such as -1 or 101) is rejected', 'a boundary value (0 or 100) is accepted', 'a score below 50 (such as 49) gives Fail', 'a score of 50 or more (such as 50) gives Pass'],
    ['the tests include invalid, boundary and normal data', ['both outcomes, Pass and Fail, are tested', '49 and 50 are tested either side of the threshold']],
    ['a trace table records the values of the variables / decisions at each step', ['for 50 the trace table shows where the decision gives the wrong result', 'the condition > 50 is used instead of >= 50']],
  ],
};
