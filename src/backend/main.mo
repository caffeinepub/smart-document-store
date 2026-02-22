import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Array "mo:core/Array";

actor {
  include MixinStorage();

  type Document = {
    id : Text;
    blob : Storage.ExternalBlob;
    name : Text;
    size : Nat;
  };

  module Document {
    public func compare(doc1 : Document, doc2 : Document) : Order.Order {
      Text.compare(doc1.name, doc2.name);
    };
  };

  let documents = Map.empty<Text, Document>();

  public shared ({ caller }) func addDocument(id : Text, blob : Storage.ExternalBlob, name : Text, size : Nat) : async () {
    let document : Document = {
      id;
      blob;
      name;
      size;
    };
    documents.add(id, document);
  };

  public query ({ caller }) func getDocument(id : Text) : async ?Document {
    documents.get(id);
  };

  public query ({ caller }) func getAllDocuments() : async [Document] {
    documents.values().toArray().sort();
  };

  public query ({ caller }) func getStorageUsage() : async Nat {
    var total : Nat = 0;
    for (doc in documents.values()) {
      total += doc.size;
    };
    total;
  };

  public shared ({ caller }) func getAvailableCapacity() : async Nat {
    let usage = await getStorageUsage();
    STORAGE_CAPACITY - usage;
  };

  let STORAGE_CAPACITY : Nat = 1_000_000_000; // 1 GB
};
